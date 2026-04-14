import './StatusCard.css';

const StatusCard = ({ title, subtitle, statusValue, statusColor, icon: Icon, onClick }) => {
  return (
    <div className={`status-card glass-panel ${onClick ? 'clickable' : ''}`} onClick={onClick}>
      <div className="status-card-header">
        {Icon && <Icon className="status-icon" size={28} style={{ color: statusColor || 'var(--color-accent)' }} />}
        <h3 className="h4 font-bold">{title}</h3>
      </div>
      <div className="status-card-body">
        {statusValue && (
          <div className="status-value h2 font-bold" style={{ color: statusColor || 'var(--text-primary)' }}>
            {statusValue}
          </div>
        )}
        {subtitle && <p className="body-large text-muted">{subtitle}</p>}
      </div>
    </div>
  );
};

export default StatusCard;
