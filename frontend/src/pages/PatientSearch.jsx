import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { t } from '../utils/i18n';

export default function PatientSearch() {
    const [query, setQuery] = useState('');
    const [district, setDistrict] = useState('');
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e?.preventDefault();
        setLoading(true);

        try {
            const params = new URLSearchParams();
            if (query) params.append('query', query);
            if (district) params.append('district', district);

            const response = await api.get(`/patients/search?${params.toString()}`);
            setPatients(response.data);
        } catch (error) {
            console.error('Search failed:', error);
            alert('Search failed');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleSearch();
    }, []);

    return (
        <div>
            <h1>{t('search_patients')}</h1>

            <div className="card mb-lg">
                <form onSubmit={handleSearch}>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Search by Name, ID, or Phone</label>
                            <input
                                type="text"
                                className="form-input"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Enter patient name, ID, or phone number"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Filter by District</label>
                            <input
                                type="text"
                                className="form-input"
                                value={district}
                                onChange={(e) => setDistrict(e.target.value)}
                                placeholder="e.g., Thiruvananthapuram"
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Searching...' : '🔍 ' + t('search')}
                    </button>
                </form>
            </div>

            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">Search Results ({patients.length})</h3>
                </div>

                {patients.length > 0 ? (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>{t('patient_id')}</th>
                                    <th>{t('full_name')}</th>
                                    <th>{t('age')}</th>
                                    <th>{t('gender')}</th>
                                    <th>{t('phone')}</th>
                                    <th>{t('current_district')}</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {patients.map((patient) => (
                                    <tr key={patient.id}>
                                        <td><strong>{patient.patient_id}</strong></td>
                                        <td>{patient.full_name}</td>
                                        <td>{patient.age || 'N/A'}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{patient.gender}</td>
                                        <td>{patient.phone}</td>
                                        <td>{patient.current_district || 'N/A'}</td>
                                        <td>
                                            <span className={`badge badge-${patient.status === 'active' ? 'success' : 'danger'}`}>
                                                {patient.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                onClick={() => navigate(`/patients/${patient.id}`)}
                                                className="btn btn-primary btn-sm"
                                            >
                                                {t('view_details')}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-muted text-center">
                        {loading ? 'Searching...' : 'No patients found. Try a different search.'}
                    </p>
                )}
            </div>
        </div>
    );
}
