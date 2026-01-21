export default function AlertBanner({ alerts }) {
    if (!alerts || alerts.length === 0) return null;

    const getSeverityClass = (severity) => {
        const classes = {
            critical: 'alert-danger',
            high: 'alert-warning',
            medium: 'alert-info',
            low: 'alert-info'
        };
        return classes[severity] || 'alert-info';
    };

    return (
        <div style={styles.container}>
            {alerts.map((alert) => (
                <div key={alert.id} className={`alert ${getSeverityClass(alert.severity)}`}>
                    <div>
                        <strong>{alert.title}</strong>
                        <p style={{ margin: '0.25rem 0 0 0' }}>{alert.description}</p>
                        {alert.location && (
                            <small style={{ opacity: 0.8 }}>Location: {alert.location}</small>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

const styles = {
    container: {
        marginBottom: 'var(--spacing-lg)'
    }
};
