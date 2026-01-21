import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { t } from '../utils/i18n';

export default function PatientProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAddRecord, setShowAddRecord] = useState(false);
    const [recordType, setRecordType] = useState('visit');

    useEffect(() => {
        fetchPatient();
    }, [id]);

    const fetchPatient = async () => {
        try {
            const response = await api.get(`/patients/${id}`);
            setPatient(response.data);
        } catch (error) {
            console.error('Failed to fetch patient:', error);
            alert('Failed to load patient data');
        } finally {
            setLoading(false);
        }
    };

    const handleAddRecord = () => {
        setShowAddRecord(true);
    };

    if (loading) {
        return <div className="loading"><div className="spinner"></div></div>;
    }

    if (!patient) {
        return <div className="card"><p>Patient not found</p></div>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-lg">
                <h1>{patient.full_name}</h1>
                <button onClick={() => navigate('/patients/search')} className="btn btn-outline">
                    ← Back to Search
                </button>
            </div>

            <div className="grid grid-3 mb-lg">
                <div className="card">
                    <h4 className="text-muted mb-sm">Patient ID</h4>
                    <p className="text-primary" style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0 }}>
                        {patient.patient_id}
                    </p>
                </div>
                <div className="card">
                    <h4 className="text-muted mb-sm">Age / Gender</h4>
                    <p style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0 }}>
                        {patient.age || 'N/A'} / {patient.gender}
                    </p>
                </div>
                <div className="card">
                    <h4 className="text-muted mb-sm">Status</h4>
                    <span className={`badge badge-${patient.status === 'active' ? 'success' : 'danger'}`} style={{ fontSize: '1rem' }}>
                        {patient.status}
                    </span>
                </div>
            </div>

            <div className="grid grid-2 mb-lg">
                <div className="card">
                    <h3 className="mb-lg">Personal Information</h3>
                    <div style={styles.infoGrid}>
                        <InfoRow label="Full Name" value={patient.full_name} />
                        <InfoRow label="Date of Birth" value={patient.date_of_birth || 'N/A'} />
                        <InfoRow label="Phone" value={patient.phone} />
                        <InfoRow label="Email" value={patient.email || 'N/A'} />
                        <InfoRow label="Preferred Language" value={patient.preferred_language?.toUpperCase() || 'N/A'} />
                    </div>
                </div>

                <div className="card">
                    <h3 className="mb-lg">Location & Employment</h3>
                    <div style={styles.infoGrid}>
                        <InfoRow label="Origin State" value={patient.origin_state || 'N/A'} />
                        <InfoRow label="Current District" value={patient.current_district || 'N/A'} />
                        <InfoRow label="Address" value={patient.current_address || 'N/A'} />
                        <InfoRow label="Employer" value={patient.employer_name || 'N/A'} />
                        <InfoRow label="Occupation" value={patient.occupation || 'N/A'} />
                    </div>
                </div>
            </div>

            <div className="card mb-lg">
                <div className="flex justify-between items-center mb-lg">
                    <h3 className="mb-0">Health Timeline</h3>
                    <button onClick={handleAddRecord} className="btn btn-primary">
                        ➕ {t('add_record')}
                    </button>
                </div>

                <div style={styles.timeline}>
                    {patient.visits?.map((visit) => (
                        <TimelineItem
                            key={`visit-${visit.id}`}
                            type="Visit"
                            date={visit.visit_date}
                            title={visit.visit_type}
                            description={visit.chief_complaint}
                            color="#0891b2"
                        />
                    ))}
                    {patient.vaccinations?.map((vac) => (
                        <TimelineItem
                            key={`vac-${vac.id}`}
                            type="Vaccination"
                            date={vac.administration_date}
                            title={vac.vaccine_name}
                            description={`Dose ${vac.dose_number || 1}`}
                            color="#10b981"
                        />
                    ))}
                    {patient.screenings?.map((screen) => (
                        <TimelineItem
                            key={`screen-${screen.id}`}
                            type="Screening"
                            date={screen.screening_date}
                            title={screen.screening_type}
                            description={`Result: ${screen.result}`}
                            color={screen.result === 'positive' ? '#ef4444' : '#8b5cf6'}
                        />
                    ))}
                    {patient.health_records?.map((record) => (
                        <TimelineItem
                            key={`record-${record.id}`}
                            type="Health Record"
                            date={record.record_date}
                            title={record.diagnosis || record.record_type}
                            description={record.symptoms}
                            color="#f59e0b"
                        />
                    ))}
                </div>

                {(!patient.visits?.length && !patient.vaccinations?.length &&
                    !patient.screenings?.length && !patient.health_records?.length) && (
                        <p className="text-muted text-center">No health records yet</p>
                    )}
            </div>

            {showAddRecord && (
                <AddRecordModal
                    patientId={patient.id}
                    onClose={() => setShowAddRecord(false)}
                    onSuccess={() => {
                        setShowAddRecord(false);
                        fetchPatient();
                    }}
                />
            )}
        </div>
    );
}

function InfoRow({ label, value }) {
    return (
        <div style={styles.infoRow}>
            <span style={styles.infoLabel}>{label}:</span>
            <span style={styles.infoValue}>{value}</span>
        </div>
    );
}

function TimelineItem({ type, date, title, description, color }) {
    return (
        <div style={styles.timelineItem}>
            <div style={{ ...styles.timelineDot, background: color }}></div>
            <div style={styles.timelineContent}>
                <div style={styles.timelineHeader}>
                    <span style={{ ...styles.timelineType, color }}>{type}</span>
                    <span style={styles.timelineDate}>{new Date(date).toLocaleDateString()}</span>
                </div>
                <h4 style={styles.timelineTitle}>{title}</h4>
                {description && <p style={styles.timelineDesc}>{description}</p>}
            </div>
        </div>
    );
}

function AddRecordModal({ patientId, onClose, onSuccess }) {
    const [recordType, setRecordType] = useState('visit');
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const endpoint = recordType === 'visit' ? '/health-records/visit' :
                recordType === 'vaccination' ? '/health-records/vaccination' :
                    recordType === 'screening' ? '/health-records/screening' :
                        '/health-records';

            await api.post(endpoint, { ...formData, patient_id: patientId });
            alert('Record added successfully!');
            onSuccess();
        } catch (error) {
            alert('Failed to add record: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.modalOverlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                <h2>Add Health Record</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Record Type</label>
                        <select
                            className="form-select"
                            value={recordType}
                            onChange={(e) => setRecordType(e.target.value)}
                        >
                            <option value="visit">Visit</option>
                            <option value="vaccination">Vaccination</option>
                            <option value="screening">Screening</option>
                            <option value="diagnosis">Diagnosis</option>
                        </select>
                    </div>

                    {recordType === 'visit' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">Visit Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    onChange={(e) => setFormData({ ...formData, visit_date: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Visit Type</label>
                                <select
                                    className="form-select"
                                    onChange={(e) => setFormData({ ...formData, visit_type: e.target.value })}
                                >
                                    <option value="checkup">Checkup</option>
                                    <option value="emergency">Emergency</option>
                                    <option value="follow_up">Follow-up</option>
                                    <option value="screening">Screening</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Chief Complaint</label>
                                <textarea
                                    className="form-textarea"
                                    onChange={(e) => setFormData({ ...formData, chief_complaint: e.target.value })}
                                ></textarea>
                            </div>
                        </>
                    )}

                    {recordType === 'vaccination' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">Vaccine Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    onChange={(e) => setFormData({ ...formData, vaccine_name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Administration Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    onChange={(e) => setFormData({ ...formData, administration_date: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Dose Number</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    onChange={(e) => setFormData({ ...formData, dose_number: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    {recordType === 'screening' && (
                        <>
                            <div className="form-group">
                                <label className="form-label">Screening Type</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    onChange={(e) => setFormData({ ...formData, screening_type: e.target.value })}
                                    placeholder="e.g., TB, HIV, Hepatitis B"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Screening Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    onChange={(e) => setFormData({ ...formData, screening_date: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Result</label>
                                <select
                                    className="form-select"
                                    onChange={(e) => setFormData({ ...formData, result: e.target.value })}
                                    required
                                >
                                    <option value="">Select result</option>
                                    <option value="negative">Negative</option>
                                    <option value="positive">Positive</option>
                                    <option value="pending">Pending</option>
                                    <option value="inconclusive">Inconclusive</option>
                                </select>
                            </div>
                        </>
                    )}

                    <div className="flex gap-md mt-lg">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Adding...' : 'Add Record'}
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

const styles = {
    infoGrid: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
    },
    infoRow: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '0.5rem 0',
        borderBottom: '1px solid var(--border-light)'
    },
    infoLabel: {
        fontWeight: '500',
        color: 'var(--text-secondary)'
    },
    infoValue: {
        color: 'var(--text-primary)',
        textAlign: 'right'
    },
    timeline: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        position: 'relative',
        paddingLeft: '2rem'
    },
    timelineItem: {
        position: 'relative',
        paddingLeft: '1.5rem'
    },
    timelineDot: {
        position: 'absolute',
        left: '-0.5rem',
        top: '0.25rem',
        width: '1rem',
        height: '1rem',
        borderRadius: '50%',
        border: '3px solid white',
        boxShadow: 'var(--shadow)'
    },
    timelineContent: {
        background: 'var(--bg-tertiary)',
        padding: '1rem',
        borderRadius: 'var(--radius-md)'
    },
    timelineHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.5rem'
    },
    timelineType: {
        fontSize: '0.8125rem',
        fontWeight: '600',
        textTransform: 'uppercase'
    },
    timelineDate: {
        fontSize: '0.8125rem',
        color: 'var(--text-muted)'
    },
    timelineTitle: {
        fontSize: '1rem',
        fontWeight: '600',
        margin: '0 0 0.25rem 0',
        textTransform: 'capitalize'
    },
    timelineDesc: {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        margin: 0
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
