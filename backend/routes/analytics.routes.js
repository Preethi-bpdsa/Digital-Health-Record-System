const express = require('express');
const { db } = require('../database');
const { authenticateToken } = require('../middleware/auth.middleware');

const router = express.Router();

// Dashboard analytics
router.get('/dashboard', authenticateToken, (req, res) => {
  try {
    const totalPatients = db.patients.filter(p => p.status === 'active').length;
    const recentRegistrations = 5; // Sample data
    const activeAlerts = db.alerts.filter(a => a.status === 'active').length;
    const pendingScreenings = db.screenings.filter(s => s.follow_up_required).length;

    const recentPositiveCases = db.screenings
      .filter(s => s.result === 'positive')
      .reduce((acc, s) => {
        const existing = acc.find(x => x.screening_type === s.screening_type);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ screening_type: s.screening_type, count: 1 });
        }
        return acc;
      }, []);

    const vaccinationCoverage = db.vaccinations.reduce((acc, v) => {
      const existing = acc.find(x => x.vaccine_name === v.vaccine_name);
      if (existing) {
        existing.vaccinated_count++;
      } else {
        acc.push({ vaccine_name: v.vaccine_name, vaccinated_count: 1 });
      }
      return acc;
    }, []).slice(0, 5);

    const districtDistribution = db.patients
      .filter(p => p.status === 'active' && p.current_district)
      .reduce((acc, p) => {
        const existing = acc.find(x => x.current_district === p.current_district);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ current_district: p.current_district, count: 1 });
        }
        return acc;
      }, []);

    res.json({
      total_patients: totalPatients,
      recent_registrations: recentRegistrations,
      active_alerts: activeAlerts,
      pending_screenings: pendingScreenings,
      recent_positive_cases: recentPositiveCases,
      vaccination_coverage: vaccinationCoverage,
      district_distribution: districtDistribution,
      recent_visits: 0
    });
  } catch (error) {
    console.error('Dashboard analytics error:', error);
    res.status(500).json({ error: 'Failed to get analytics' });
  }
});

// Patient statistics
router.get('/patients', authenticateToken, (req, res) => {
  try {
    const genderDistribution = db.patients
      .filter(p => p.status === 'active')
      .reduce((acc, p) => {
        const existing = acc.find(x => x.gender === p.gender);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ gender: p.gender, count: 1 });
        }
        return acc;
      }, []);

    const ageGroups = db.patients
      .filter(p => p.status === 'active' && p.age)
      .reduce((acc, p) => {
        let group = 'Over 60';
        if (p.age < 18) group = 'Under 18';
        else if (p.age <= 30) group = '18-30';
        else if (p.age <= 45) group = '31-45';
        else if (p.age <= 60) group = '46-60';

        const existing = acc.find(x => x.age_group === group);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ age_group: group, count: 1 });
        }
        return acc;
      }, []);

    const originStates = db.patients
      .filter(p => p.status === 'active' && p.origin_state)
      .reduce((acc, p) => {
        const existing = acc.find(x => x.origin_state === p.origin_state);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ origin_state: p.origin_state, count: 1 });
        }
        return acc;
      }, [])
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    res.json({
      gender_distribution: genderDistribution,
      age_groups: ageGroups,
      origin_states: originStates
    });
  } catch (error) {
    console.error('Patient statistics error:', error);
    res.status(500).json({ error: 'Failed to get patient statistics' });
  }
});

module.exports = router;
