import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { username, password });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.loginBox}>
                <div style={styles.header}>
                    <h1 style={styles.title}>🏥 Migrant Health System</h1>
                    <p style={styles.subtitle}>Kerala Digital Health Records</p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={styles.footerText}>Default credentials: admin / admin123</p>
                    <p style={styles.sdgText}>Supporting SDG 3, 10, and 16</p>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)',
        padding: '2rem'
    },
    loginBox: {
        background: 'white',
        borderRadius: 'var(--radius-xl)',
        padding: '3rem',
        width: '100%',
        maxWidth: '450px',
        boxShadow: 'var(--shadow-xl)'
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem'
    },
    title: {
        fontSize: '2rem',
        fontWeight: '700',
        color: 'var(--primary)',
        margin: '0 0 0.5rem 0'
    },
    subtitle: {
        fontSize: '1rem',
        color: 'var(--text-secondary)',
        margin: 0
    },
    form: {
        marginBottom: '2rem'
    },
    footer: {
        textAlign: 'center',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border)'
    },
    footerText: {
        fontSize: '0.875rem',
        color: 'var(--text-muted)',
        margin: '0 0 0.5rem 0'
    },
    sdgText: {
        fontSize: '0.75rem',
        color: 'var(--primary)',
        fontWeight: '600',
        margin: 0
    }
};
