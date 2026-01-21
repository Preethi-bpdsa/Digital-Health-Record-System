import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { t } from '../utils/i18n';

export default function PatientRegistration() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: '',
        date_of_birth: '',
        age: '',
        gender: 'male',
        phone: '',
        alternate_phone: '',
        email: '',
        origin_state: '',
        origin_country: 'India',
        current_address: '',
        current_district: '',
        current_panchayat: '',
        employer_name: '',
        employer_contact: '',
        occupation: '',
        emergency_contact_name: '',
        emergency_contact_phone: '',
        emergency_contact_relation: '',
        preferred_language: 'ml'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/patients', formData);
            alert('Patient registered successfully!');
            navigate(`/patients/${response.data.id}`);
        } catch (error) {
            alert('Failed to register patient: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>{t('register_patient')}</h1>

            <form onSubmit={handleSubmit} className="card">
                <h3 className="mb-lg">Personal Information</h3>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">{t('full_name')} *</label>
                        <input
                            type="text"
                            name="full_name"
                            className="form-input"
                            value={formData.full_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('date_of_birth')}</label>
                        <input
                            type="date"
                            name="date_of_birth"
                            className="form-input"
                            value={formData.date_of_birth}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('age')}</label>
                        <input
                            type="number"
                            name="age"
                            className="form-input"
                            value={formData.age}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('gender')} *</label>
                        <select
                            name="gender"
                            className="form-select"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="male">{t('male')}</option>
                            <option value="female">{t('female')}</option>
                            <option value="other">{t('other')}</option>
                        </select>
                    </div>
                </div>

                <h3 className="mb-lg mt-xl">Contact Information</h3>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">{t('phone')} *</label>
                        <input
                            type="tel"
                            name="phone"
                            className="form-input"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Alternate Phone</label>
                        <input
                            type="tel"
                            name="alternate_phone"
                            className="form-input"
                            value={formData.alternate_phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('email')}</label>
                        <input
                            type="email"
                            name="email"
                            className="form-input"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Preferred Language</label>
                        <select
                            name="preferred_language"
                            className="form-select"
                            value={formData.preferred_language}
                            onChange={handleChange}
                        >
                            <option value="en">English</option>
                            <option value="ml">Malayalam</option>
                            <option value="ta">Tamil</option>
                        </select>
                    </div>
                </div>

                <h3 className="mb-lg mt-xl">Location Information</h3>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">{t('origin_state')}</label>
                        <input
                            type="text"
                            name="origin_state"
                            className="form-input"
                            value={formData.origin_state}
                            onChange={handleChange}
                            placeholder="e.g., West Bengal, Bihar, Assam"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Origin Country</label>
                        <input
                            type="text"
                            name="origin_country"
                            className="form-input"
                            value={formData.origin_country}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('current_district')}</label>
                        <input
                            type="text"
                            name="current_district"
                            className="form-input"
                            value={formData.current_district}
                            onChange={handleChange}
                            placeholder="e.g., Thiruvananthapuram, Kochi"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Current Panchayat/Municipality</label>
                        <input
                            type="text"
                            name="current_panchayat"
                            className="form-input"
                            value={formData.current_panchayat}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">{t('address')}</label>
                    <textarea
                        name="current_address"
                        className="form-textarea"
                        value={formData.current_address}
                        onChange={handleChange}
                        rows="3"
                    ></textarea>
                </div>

                <h3 className="mb-lg mt-xl">Employment Information</h3>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">{t('employer')}</label>
                        <input
                            type="text"
                            name="employer_name"
                            className="form-input"
                            value={formData.employer_name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Employer Contact</label>
                        <input
                            type="tel"
                            name="employer_contact"
                            className="form-input"
                            value={formData.employer_contact}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">{t('occupation')}</label>
                        <input
                            type="text"
                            name="occupation"
                            className="form-input"
                            value={formData.occupation}
                            onChange={handleChange}
                            placeholder="e.g., Construction Worker, Domestic Worker"
                        />
                    </div>
                </div>

                <h3 className="mb-lg mt-xl">Emergency Contact</h3>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Emergency Contact Name</label>
                        <input
                            type="text"
                            name="emergency_contact_name"
                            className="form-input"
                            value={formData.emergency_contact_name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Emergency Contact Phone</label>
                        <input
                            type="tel"
                            name="emergency_contact_phone"
                            className="form-input"
                            value={formData.emergency_contact_phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Relation</label>
                        <input
                            type="text"
                            name="emergency_contact_relation"
                            className="form-input"
                            value={formData.emergency_contact_relation}
                            onChange={handleChange}
                            placeholder="e.g., Spouse, Parent, Sibling"
                        />
                    </div>
                </div>

                <div className="flex gap-md mt-xl">
                    <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                        {loading ? 'Registering...' : t('submit')}
                    </button>
                    <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-outline btn-lg">
                        {t('cancel')}
                    </button>
                </div>
            </form>
        </div>
    );
}
