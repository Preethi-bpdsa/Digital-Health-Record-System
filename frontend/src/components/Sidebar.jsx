import { Link, useLocation } from 'react-router-dom';
import { t } from '../utils/i18n';

export default function Sidebar() {
    const location = useLocation();

    const menuItems = [
        { path: '/dashboard', label: t('dashboard'), icon: '📊' },
        { path: '/patients/search', label: t('search_patients'), icon: '🔍' },
        { path: '/patients/register', label: t('register_patient'), icon: '➕' },
        { path: '/surveillance', label: t('surveillance'), icon: '🔬' },
        { path: '/reports', label: t('reports'), icon: '📈' }
    ];

    return (
        <aside style={styles.sidebar}>
            <div style={styles.logo}>
                <h2 style={styles.logoText}>🏥 Migrant Health</h2>
                <p style={styles.logoSubtext}>Kerala</p>
            </div>

            <nav style={styles.nav}>
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        style={{
                            ...styles.navItem,
                            ...(location.pathname === item.path ? styles.navItemActive : {})
                        }}
                    >
                        <span style={styles.navIcon}>{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
}

const styles = {
    sidebar: {
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: '280px',
        background: 'linear-gradient(180deg, #0891b2 0%, #0e7490 100%)',
        color: 'white',
        padding: '2rem 0',
        boxShadow: '4px 0 10px rgba(0,0,0,0.1)',
        zIndex: 100
    },
    logo: {
        padding: '0 1.5rem',
        marginBottom: '2rem',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        paddingBottom: '1.5rem'
    },
    logoText: {
        fontSize: '1.5rem',
        fontWeight: '700',
        margin: '0 0 0.25rem 0',
        color: 'white'
    },
    logoSubtext: {
        fontSize: '0.875rem',
        opacity: 0.9,
        margin: 0,
        color: 'white'
    },
    nav: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '0 1rem'
    },
    navItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.875rem 1rem',
        borderRadius: '0.5rem',
        color: 'white',
        textDecoration: 'none',
        fontSize: '0.9375rem',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        opacity: 0.85
    },
    navItemActive: {
        background: 'rgba(255,255,255,0.2)',
        opacity: 1,
        fontWeight: '600'
    },
    navIcon: {
        fontSize: '1.25rem'
    }
};
