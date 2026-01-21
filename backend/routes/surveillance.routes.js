const express = require('express');
const { db, addHealthRecord, logAudit } = require('../database');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

// Get disease statistics
router.get('/statistics', authenticateToken, (req, res) => {
    try {
        // Screening results by type
        const screeningStats = db.screenings.reduce((acc, s) => {
            const key = `${s.screening_type}-${s.result}`;
            const existing = acc.find(x => x.screening_type === s.screening_type && x.result === s.result);
            if (existing) {
                existing.count++;
            } else {
                acc.push({ screening_type: s.screening_type, result: s.result, count: 1 });
            }
            return acc;
        }, []);

        // Vaccination coverage
        const vaccinationStats = db.vaccinations.reduce((acc, v) => {
            const existing = acc.find(x => x.vaccine_name === v.vaccine_name);
            if (existing) {
                existing.vaccinated_count++;
            } else {
                acc.push({ vaccine_name: v.vaccine_name, vaccinated_count: 1 });
            }
            return acc;
        }, []);

        const totalPatients = db.patients.filter(p => p.status === 'active').length;

        res.json({
            screening_statistics: screeningStats,
            district_statistics: [],
            vaccination_coverage: vaccinationStats,
            total_active_patients: totalPatients
        });
    } catch (error) {
        console.error('Get statistics error:', error);
        res.status(500).json({ error: 'Failed to get statistics' });
    }
});

// Get active alerts
router.get('/alerts', authenticateToken, (req, res) => {
    try {
        const alerts = db.alerts.filter(a => a.status === 'active');
        res.json(alerts);
    } catch (error) {
        console.error('Get alerts error:', error);
        res.status(500).json({ error: 'Failed to get alerts' });
    }
});

// Create alert
router.post('/alerts', authenticateToken, authorizeRoles('admin', 'healthcare_worker'), (req, res) => {
    try {
        const { alert_type, severity, title, description, affected_count, location } = req.body;

        const alert = {
            id: db.alerts.length + 1,
            alert_type,
            severity,
            title,
            description,
            affected_count: affected_count || 0,
            location,
            status: 'active',
            created_by: req.user.id,
            created_at: new Date().toISOString()
        };

        db.alerts.push(alert);

        logAudit(req.user.id, 'CREATE', 'alerts', alert.id, `Created alert: ${title}`);

        res.status(201).json(alert);
    } catch (error) {
        console.error('Create alert error:', error);
        res.status(500).json({ error: 'Failed to create alert' });
    }
});

module.exports = router;
