import { useState } from 'react';
import api from '../utils/api';
import { t } from '../utils/i18n';

export default function Reports() {
    const [reportType, setReportType] = useState('vaccination');
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState(null);

    const generateReport = async () => {
        setLoading(true);
        try {
            let response;
            if (reportType === 'vaccination') {
                response = await api.get('/surveillance/statistics');
                setReportData({
                    title: 'Vaccination Coverage Report',
                    data: response.data.vaccination_coverage,
                    total: response.data.total_active_patients
                });
            } else if (reportType === 'screening') {
                response = await api.get('/surveillance/statistics');
                setReportData({
                    title: 'Disease Screening Report',
                    data: response.data.screening_statistics
                });
            } else if (reportType === 'patients') {
                response = await api.get('/analytics/patients');
                setReportData({
                    title: 'Patient Demographics Report',
                    data: response.data
                });
            }
        } catch (error) {
            alert('Failed to generate report');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>{t('reports')}</h1>

            <div className="card mb-lg">
                <h3 className="mb-lg">Generate Report</h3>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Report Type</label>
                        <select
                            className="form-select"
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                        >
                            <option value="vaccination">Vaccination Coverage</option>
                            <option value="screening">Disease Screening</option>
                            <option value="patients">Patient Demographics</option>
                        </select>
                    </div>
                </div>

                <button onClick={generateReport} className="btn btn-primary" disabled={loading}>
                    {loading ? 'Generating...' : '📊 Generate Report'}
                </button>
            </div>

            {reportData && (
                <div className="card">
                    <div className="flex justify-between items-center mb-lg">
                        <h3 className="mb-0">{reportData.title}</h3>
                        <button onClick={() => window.print()} className="btn btn-outline btn-sm">
                            🖨️ Print Report
                        </button>
                    </div>

                    {reportType === 'vaccination' && (
                        <div>
                            <p className="mb-lg">Total Active Patients: <strong>{reportData.total}</strong></p>
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Vaccine Name</th>
                                            <th>Vaccinated Count</th>
                                            <th>Coverage %</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reportData.data?.map((item, idx) => (
                                            <tr key={idx}>
                                                <td>{item.vaccine_name}</td>
                                                <td>{item.vaccinated_count}</td>
                                                <td>{Math.round((item.vaccinated_count / reportData.total) * 100)}%</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {reportType === 'screening' && (
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Screening Type</th>
                                        <th>Result</th>
                                        <th>Count</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.data?.map((item, idx) => (
                                        <tr key={idx}>
                                            <td style={{ textTransform: 'capitalize' }}>{item.screening_type}</td>
                                            <td>
                                                <span className={`badge badge-${item.result === 'positive' ? 'danger' : item.result === 'negative' ? 'success' : 'warning'}`}>
                                                    {item.result}
                                                </span>
                                            </td>
                                            <td>{item.count}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {reportType === 'patients' && (
                        <div>
                            <h4 className="mt-lg mb-md">Gender Distribution</h4>
                            <div className="table-container mb-lg">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Gender</th>
                                            <th>Count</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reportData.data?.gender_distribution?.map((item, idx) => (
                                            <tr key={idx}>
                                                <td style={{ textTransform: 'capitalize' }}>{item.gender}</td>
                                                <td>{item.count}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <h4 className="mt-lg mb-md">Age Groups</h4>
                            <div className="table-container mb-lg">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Age Group</th>
                                            <th>Count</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reportData.data?.age_groups?.map((item, idx) => (
                                            <tr key={idx}>
                                                <td>{item.age_group}</td>
                                                <td>{item.count}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <h4 className="mt-lg mb-md">Top Origin States</h4>
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>State</th>
                                            <th>Count</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reportData.data?.origin_states?.map((item, idx) => (
                                            <tr key={idx}>
                                                <td>{item.origin_state}</td>
                                                <td>{item.count}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
