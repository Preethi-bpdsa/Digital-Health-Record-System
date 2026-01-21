export default function StatsCard({ value, label, icon, color = 'var(--primary)' }) {
    return (
        <div className="stats-card" style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)` }}>
            <div style={styles.icon}>{icon}</div>
            <div className="stats-card-value">{value}</div>
            <div className="stats-card-label">{label}</div>
        </div>
    );
}

const styles = {
    icon: {
        fontSize: '2rem',
        marginBottom: '0.5rem',
        opacity: 0.9
    }
};
