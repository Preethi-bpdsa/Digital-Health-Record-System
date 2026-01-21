const express = require('express');
const { db, addHealthRecord, logAudit } = require('../database');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

// Add health record
router.post('/', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const { patient_id, record_type, record_date, diagnosis, symptoms, treatment, prescription, notes, follow_up_date } = req.body;

        const record = addHealthRecord('health_records', {
            patient_id: parseInt(patient_id),
            record_type,
            record_date,
            diagnosis,
            symptoms,
            treatment,
            prescription,
            notes,
            follow_up_date,
            recorded_by: req.user.id
        });

        logAudit(req.user.id, 'CREATE', 'health_records', record.id,
            `Added health record for patient ${patient_id}`);

        res.status(201).json(record);
    } catch (error) {
        console.error('Add health record error:', error);
        res.status(500).json({ error: 'Failed to add health record' });
    }
});

// Add vaccination
router.post('/vaccination', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const { patient_id, vaccine_name, vaccine_type, dose_number, administration_date, next_dose_date, batch_number, site, notes } = req.body;

        const vaccination = addHealthRecord('vaccinations', {
            patient_id: parseInt(patient_id),
            vaccine_name,
            vaccine_type,
            dose_number,
            administration_date,
            next_dose_date,
            batch_number,
            site,
            notes,
            administered_by: req.user.id
        });

        logAudit(req.user.id, 'CREATE', 'vaccinations', vaccination.id,
            `Recorded vaccination for patient ${patient_id}`);

        res.status(201).json(vaccination);
    } catch (error) {
        console.error('Add vaccination error:', error);
        res.status(500).json({ error: 'Failed to add vaccination' });
    }
});

// Add screening
router.post('/screening', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const { patient_id, screening_type, screening_date, result, test_method, notes, follow_up_required } = req.body;

        const screening = addHealthRecord('screenings', {
            patient_id: parseInt(patient_id),
            screening_type,
            screening_date,
            result,
            test_method,
            notes,
            follow_up_required: follow_up_required ? 1 : 0,
            screened_by: req.user.id
        });

        logAudit(req.user.id, 'CREATE', 'screenings', screening.id,
            `Recorded screening for patient ${patient_id}`);

        res.status(201).json(screening);
    } catch (error) {
        console.error('Add screening error:', error);
        res.status(500).json({ error: 'Failed to add screening' });
    }
});

// Add visit
router.post('/visit', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const { patient_id, visit_date, visit_type, chief_complaint, vital_signs, diagnosis, treatment_given, referral } = req.body;

        const visit = addHealthRecord('visits', {
            patient_id: parseInt(patient_id),
            visit_date,
            visit_type,
            chief_complaint,
            vital_signs,
            diagnosis,
            treatment_given,
            referral,
            attended_by: req.user.id
        });

        logAudit(req.user.id, 'CREATE', 'visits', visit.id,
            `Recorded visit for patient ${patient_id}`);

        res.status(201).json(visit);
    } catch (error) {
        console.error('Add visit error:', error);
        res.status(500).json({ error: 'Failed to add visit' });
    }
});

module.exports = router;
