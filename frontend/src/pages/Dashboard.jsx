import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { t } from '../utils/i18n';
import StatsCard from '../components/StatsCard';
import AlertBanner from '../components/AlertBanner';

export default function Dashboard() {
    const [analytics, setAnalytics] = useState(null);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [analyticsRes, alertsRes] = await Promise.all([
                api.get('/analytics/dashboard'),
                api.get('/surveillance/alerts')
            ]);
            setAnalytics(analyticsRes.data);
            setAlerts(alertsRes.data);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    return (
        <div>
            <h1>{t('dashboard')}</h1>

            <AlertBanner alerts={alerts} />

            <div className="grid grid-4 mb-xl">
                <StatsCard
                    value={analytics?.total_patients || 0}
                    label={t('total_patients')}
                    icon="👥"
                    color="#0891b2"
                />
                <StatsCard
                    value={analytics?.recent_registrations || 0}
                    label={t('recent_registrations')}
                    icon="📝"
                    color="#10b981"
                />
                <StatsCard
                    value={analytics?.active_alerts || 0}
                    label={t('active_alerts')}
                    icon="⚠️"
                    color="#f59e0b"
                />
                <StatsCard
                    value={analytics?.pending_screenings || 0}
                    label={t('pending_screenings')}
                    icon="🔬"
                    color="#8b5cf6"
                />
            </div>

            <div className="grid grid-2">
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">{t('recent_positive_cases')}</h3>
                    </div>
                    {analytics?.recent_positive_cases?.length > 0 ? (
                        <div style={styles.casesList}>
                            {analytics.recent_positive_cases.map((item, idx) => (
                                <div key={idx} style={styles.caseItem}>
                                    <span style={styles.caseName}>{item.screening_type}</span>
                                    <span className="badge badge-danger">{item.count} cases</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted">No recent positive cases</p>
                    )}
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">{t('vaccination_coverage')}</h3>
                    </div>
                    {analytics?.vaccination_coverage?.length > 0 ? (
                        <div style={styles.vaccineList}>
                            {analytics.vaccination_coverage.map((item, idx) => (
                                <div key={idx} style={styles.vaccineItem}>
                                    <div>
                                        <div style={styles.vaccineName}>{item.vaccine_name}</div>
                                        <div style={styles.vaccineCount}>{item.vaccinated_count} patients</div>
                                    </div>
                                    <div style={styles.vaccinePercentage}>
                                        {Math.round((item.vaccinated_count / analytics.total_patients) * 100)}%
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted">No vaccination data available</p>
                    )}
                </div>
            </div>

            <div className="card mt-lg">
                <div className="card-header">
                    <h3 className="card-title">Patient Distribution by District</h3>
                </div>
                {analytics?.district_distribution?.length > 0 ? (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>District</th>
                                    <th>Patient Count</th>
                                    <th>Percentage</th>
                                </tr>
                            </thead>
                            <tbody>
                                {analytics.district_distribution.map((item, idx) => (
                                    <tr key={idx}>
                                        <td>{item.current_district}</td>
                                        <td>{item.count}</td>
                                        <td>{Math.round((item.count / analytics.total_patients) * 100)}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-muted">No district data available</p>
                )}
            </div>

            <div style={styles.quickActions} className="mt-xl">
                <button onClick={() => navigate('/patients/register')} className="btn btn-primary btn-lg">
                    ➕ {t('register_patient')}
                </button>
                <button onClick={() => navigate('/patients/search')} className="btn btn-secondary btn-lg">
                    🔍 {t('search_patients')}
                </button>
                <button onClick={() => navigate('/surveillance')} className="btn btn-outline btn-lg">
                    🔬 {t('surveillance')}
                </button>
            </div>
        </div>
    );
}

const styles = {
    casesList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
    },
    caseItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0.75rem',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)'
    },
    caseName: {
        fontWeight: '500',
        textTransform: 'capitalize'
    },
    vaccineList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    },
    vaccineItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)'
    },
    vaccineName: {
        fontWeight: '600',
        fontSize: '0.9375rem',
        marginBottom: '0.25rem'
    },
    vaccineCount: {
        fontSize: '0.8125rem',
        color: 'var(--text-muted)'
    },
    vaccinePercentage: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--primary)'
    },
    quickActions: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center'
    }
};
