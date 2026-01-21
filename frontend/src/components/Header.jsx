import { useNavigate } from 'react-router-dom';
import { setLanguage, getLanguage } from '../utils/i18n';
import { useState } from 'react';

export default function Header() {
    const navigate = useNavigate();
    const [currentLang, setCurrentLang] = useState(getLanguage());
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleLanguageChange = (lang) => {
        setLanguage(lang);
        setCurrentLang(lang);
        window.location.reload(); // Reload to apply language changes
    };

    return (
        <header style={styles.header}>
            <div style={styles.headerContent}>
                <h1 style={styles.title}>Digital Health Record Management System</h1>

                <div style={styles.headerRight}>
                    <div style={styles.langSelector}>
                        <button
                            onClick={() => handleLanguageChange('en')}
                            style={{
                                ...styles.langBtn,
                                ...(currentLang === 'en' ? styles.langBtnActive : {})
                            }}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => handleLanguageChange('ml')}
                            style={{
                                ...styles.langBtn,
                                ...(currentLang === 'ml' ? styles.langBtnActive : {})
                            }}
                        >
                            ML
                        </button>
                        <button
                            onClick={() => handleLanguageChange('ta')}
                            style={{
                                ...styles.langBtn,
                                ...(currentLang === 'ta' ? styles.langBtnActive : {})
                            }}
                        >
                            TA
                        </button>
                    </div>

                    <div style={styles.userInfo}>
                        <span style={styles.userName}>{user.full_name}</span>
                        <span style={styles.userRole}>{user.role}</span>
                    </div>

                    <button onClick={handleLogout} className="btn btn-outline btn-sm">
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}

const styles = {
    header: {
        background: 'white',
        borderBottom: '1px solid var(--border)',
        padding: '1rem 2rem',
        boxShadow: 'var(--shadow-sm)'
    },
    headerContent: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    title: {
        fontSize: '1.25rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
        margin: 0
    },
    headerRight: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem'
    },
    langSelector: {
        display: 'flex',
        gap: '0.25rem',
        background: 'var(--bg-tertiary)',
        padding: '0.25rem',
        borderRadius: 'var(--radius-md)'
    },
    langBtn: {
        padding: '0.375rem 0.75rem',
        border: 'none',
        background: 'transparent',
        borderRadius: 'var(--radius-sm)',
        fontSize: '0.8125rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'var(--transition)',
        color: 'var(--text-secondary)'
    },
    langBtnActive: {
        background: 'white',
        color: 'var(--primary)',
        boxShadow: 'var(--shadow-sm)'
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end'
    },
    userName: {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: 'var(--text-primary)'
    },
    userRole: {
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        textTransform: 'capitalize'
    }
};
