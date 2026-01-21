import { useState, useEffect } from 'react';
import api from '../utils/api';
import { t } from '../utils/i18n';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Surveillance() {
    const [statistics, setStatistics] = useState(null);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddAlert, setShowAddAlert] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, alertsRes] = await Promise.all([
                api.get('/surveillance/statistics'),
                api.get('/surveillance/alerts')
            ]);
            setStatistics(statsRes.data);
            setAlerts(alertsRes.data);
        } catch (error) {
            console.error('Failed to fetch surveillance data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    // Prepare chart data
    const screeningData = statistics?.screening_statistics?.reduce((acc, item) => {
        const existing = acc.find(x => x.type === item.screening_type);
        if (existing) {
            existing[item.result] = item.count;
        } else {
            acc.push({ type: item.screening_type, [item.result]: item.count });
        }
        return acc;
    }, []) || [];

    return (
        <div>
            <div className="flex justify-between items-center mb-lg">
                <h1>{t('surveillance')}</h1>
                <button onClick={() => setShowAddAlert(true)} className="btn btn-primary">
                    ➕ Create Alert
                </button>
            </div>

            {/* Active Alerts */}
            <div className="card mb-lg">
                <h3 className="mb-lg">Active Health Alerts</h3>
                {alerts.length > 0 ? (
                    <div style={styles.alertsList}>
                        {alerts.map((alert) => (
                            <div key={alert.id} style={styles.alertCard}>
                                <div style={styles.alertHeader}>
                                    <span style={{
                                        ...styles.severityBadge,
                                        background: getSeverityColor(alert.severity)
                                    }}>
                                        {alert.severity}
                                    </span>
                                    <span style={styles.alertType}>{alert.alert_type}</span>
                                </div>
                                <h4 style={styles.alertTitle}>{alert.title}</h4>
                                <p style={styles.alertDesc}>{alert.description}</p>
                                <div style={styles.alertFooter}>
                                    {alert.location && <span>📍 {alert.location}</span>}
                                    {alert.affected_count > 0 && <span>👥 {alert.affected_count} affected</span>}
                                    <span>🕒 {new Date(alert.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted">No active alerts</p>
                )}
            </div>

            {/* Screening Statistics */}
            <div className="card mb-lg">
                <h3 className="mb-lg">Disease Screening Results</h3>
                {screeningData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={screeningData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="type" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="positive" fill="#ef4444" name="Positive" />
                            <Bar dataKey="negative" fill="#10b981" name="Negative" />
                            <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="text-muted">No screening data available</p>
                )}
            </div>

            {/* District Statistics */}
            <div className="card">
                <h3 className="mb-lg">Positive Cases by District</h3>
                {statistics?.district_statistics?.length > 0 ? (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>District</th>
                                    <th>Disease Type</th>
                                    <th>Positive Cases</th>
                                </tr>
                            </thead>
                            <tbody>
                                {statistics.district_statistics.map((item, idx) => (
                                    <tr key={idx}>
                                        <td>{item.current_district}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{item.screening_type}</td>
                                        <td><span className="badge badge-danger">{item.count}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-muted">No district data available</p>
                )}
            </div>

            {showAddAlert && (
                <AddAlertModal
                    onClose={() => setShowAddAlert(false)}
                    onSuccess={() => {
                        setShowAddAlert(false);
                        fetchData();
                    }}
                />
            )}
        </div>
    );
}

function AddAlertModal({ onClose, onSuccess }) {
    const [formData, setFormData] = useState({
        alert_type: 'outbreak',
        severity: 'medium',
        title: '',
        description: '',
        location: '',
        affected_count: 0
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/surveillance/alerts', formData);
            alert('Alert created successfully!');
            onSuccess();
        } catch (error) {
            alert('Failed to create alert: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.modalOverlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                <h2>Create Health Alert</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Alert Type</label>
                        <select
                            className="form-select"
                            value={formData.alert_type}
                            onChange={(e) => setFormData({ ...formData, alert_type: e.target.value })}
                            required
                        >
                            <option value="outbreak">Outbreak</option>
                            <option value="high_risk">High Risk</option>
                            <option value="vaccination_due">Vaccination Due</option>
                            <option value="follow_up">Follow-up Required</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Severity</label>
                        <select
                            className="form-select"
                            value={formData.severity}
                            onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                            required
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            className="form-input"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-textarea"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Location</label>
                        <input
                            type="text"
                            className="form-input"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            placeholder="e.g., Thiruvananthapuram District"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Affected Count</label>
                        <input
                            type="number"
                            className="form-input"
                            value={formData.affected_count}
                            onChange={(e) => setFormData({ ...formData, affected_count: parseInt(e.target.value) })}
                        />
                    </div>

                    <div className="flex gap-md mt-lg">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Alert'}
                        </button>
                        <button type="button" onClick={onClose} className="btn btn-outline">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function getSeverityColor(severity) {
    const colors = {
        critical: '#ef4444',
        high: '#f59e0b',
        medium: '#3b82f6',
        low: '#10b981'
    };
    return colors[severity] || colors.medium;
}

const styles = {
    alertsList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1rem'
    },
    alertCard: {
        padding: '1.25rem',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-md)',
        border: '2px solid var(--border)'
    },
    alertHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.75rem'
    },
    severityBadge: {
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: '600',
        color: 'white',
        textTransform: 'uppercase'
    },
    alertType: {
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        fontWeight: '600'
    },
    alertTitle: {
        fontSize: '1.125rem',
        fontWeight: '600',
        margin: '0 0 0.5rem 0'
    },
    alertDesc: {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        marginBottom: '1rem'
    },
    alertFooter: {
        display: 'flex',
        gap: '1rem',
        fontSize: '0.8125rem',
        color: 'var(--text-muted)',
        flexWrap: 'wrap'
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
    },
    modal: {
        background: 'white',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        maxWidth: '600px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto'
    }
};
