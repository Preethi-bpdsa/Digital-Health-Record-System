const express = require('express');
const { db, logAudit, addPatient, searchPatients, findPatient, getPatientRecords } = require('../database');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

// Generate unique patient ID
function generatePatientId() {
    const prefix = 'MH';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${timestamp}${random}`;
}

// Register new patient
router.post('/', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const patientData = req.body;
        const patientId = generatePatientId();

        const result = db.prepare(`
      INSERT INTO patients (
        patient_id, full_name, date_of_birth, age, gender, phone, alternate_phone,
        email, origin_state, origin_country, current_address, current_district,
        current_panchayat, employer_name, employer_contact, occupation,
        emergency_contact_name, emergency_contact_phone, emergency_contact_relation,
        preferred_language, registered_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
            patientId, patientData.full_name, patientData.date_of_birth, patientData.age,
            patientData.gender, patientData.phone, patientData.alternate_phone,
            patientData.email, patientData.origin_state, patientData.origin_country || 'India',
            patientData.current_address, patientData.current_district, patientData.current_panchayat,
            patientData.employer_name, patientData.employer_contact, patientData.occupation,
            patientData.emergency_contact_name, patientData.emergency_contact_phone,
            patientData.emergency_contact_relation, patientData.preferred_language, req.user.id
        );

        logAudit(req.user.id, 'CREATE', 'patients', result.lastInsertRowid,
            `Registered patient: ${patientData.full_name}`, req.ip);

        const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(result.lastInsertRowid);
        res.status(201).json(patient);
    } catch (error) {
        console.error('Patient registration error:', error);
        res.status(500).json({ error: 'Failed to register patient' });
    }
});

// Search patients
router.get('/search', authenticateToken, (req, res) => {
    try {
        const { query, district, status } = req.query;
        let sql = 'SELECT * FROM patients WHERE 1=1';
        const params = [];

        if (query) {
            sql += ' AND (full_name LIKE ? OR patient_id LIKE ? OR phone LIKE ?)';
            const searchTerm = `%${query}%`;
            params.push(searchTerm, searchTerm, searchTerm);
        }

        if (district) {
            sql += ' AND current_district = ?';
            params.push(district);
        }

        if (status) {
            sql += ' AND status = ?';
            params.push(status);
        }

        sql += ' ORDER BY registration_date DESC LIMIT 100';

        const patients = db.prepare(sql).all(...params);
        res.json(patients);
    } catch (error) {
        console.error('Patient search error:', error);
        res.status(500).json({ error: 'Search failed' });
    }
});

// Get patient by ID
router.get('/:id', authenticateToken, (req, res) => {
    try {
        const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.params.id);

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        // Get health records
        const healthRecords = db.prepare('SELECT * FROM health_records WHERE patient_id = ? ORDER BY record_date DESC')
            .all(req.params.id);

        // Get vaccinations
        const vaccinations = db.prepare('SELECT * FROM vaccinations WHERE patient_id = ? ORDER BY administration_date DESC')
            .all(req.params.id);

        // Get screenings
        const screenings = db.prepare('SELECT * FROM screenings WHERE patient_id = ? ORDER BY screening_date DESC')
            .all(req.params.id);

        // Get visits
        const visits = db.prepare('SELECT * FROM visits WHERE patient_id = ? ORDER BY visit_date DESC')
            .all(req.params.id);

        logAudit(req.user.id, 'VIEW', 'patients', patient.id,
            `Viewed patient: ${patient.full_name}`, req.ip);

        res.json({
            ...patient,
            health_records: healthRecords,
            vaccinations,
            screenings,
            visits
        });
    } catch (error) {
        console.error('Get patient error:', error);
        res.status(500).json({ error: 'Failed to get patient' });
    }
});

// Update patient
router.put('/:id', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const updates = req.body;
        const fields = Object.keys(updates).filter(k => k !== 'id' && k !== 'patient_id');

        if (fields.length === 0) {
            return res.status(400).json({ error: 'No fields to update' });
        }

        const sql = `UPDATE patients SET ${fields.map(f => `${f} = ?`).join(', ')} WHERE id = ?`;
        const values = [...fields.map(f => updates[f]), req.params.id];

        db.prepare(sql).run(...values);

        logAudit(req.user.id, 'UPDATE', 'patients', req.params.id,
            `Updated patient fields: ${fields.join(', ')}`, req.ip);

        const patient = db.prepare('SELECT * FROM patients WHERE id = ?').get(req.params.id);
        res.json(patient);
    } catch (error) {
        console.error('Update patient error:', error);
        res.status(500).json({ error: 'Failed to update patient' });
    }
});

// Get all patients (with pagination)
router.get('/', authenticateToken, (req, res) => {
    try {
        const { page = 1, limit = 50 } = req.query;
        const offset = (page - 1) * limit;

        const patients = db.prepare('SELECT * FROM patients ORDER BY registration_date DESC LIMIT ? OFFSET ?')
            .all(limit, offset);

        const total = db.prepare('SELECT COUNT(*) as count FROM patients').get();

        res.json({
            patients,
            total: total.count,
            page: parseInt(page),
            totalPages: Math.ceil(total.count / limit)
        });
    } catch (error) {
        console.error('Get patients error:', error);
        res.status(500).json({ error: 'Failed to get patients' });
    }
});

module.exports = router;
