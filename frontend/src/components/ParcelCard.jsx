const STATUS_STYLES = {
  booked: { bg: '#E8F0FE', color: '#2B5BB5' },
  'in-transit': { bg: '#FFF3E6', color: '#B85D19' },
  'out-for-delivery': { bg: '#F1ECFA', color: '#6B5B95' },
  delivered: { bg: '#EAF7EE', color: '#256D3B' },
  cancelled: { bg: '#EEF1F5', color: '#5C677D' },
};

function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeStyle = STATUS_STYLES[status] || STATUS_STYLES.cancelled;

  return (
    <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Tracking ID
            </span>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>
              {trackingId}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <span
              className="pill-badge"
              style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.color }}
            >
              {status}
            </span>
            {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)', fontSize: '0.9rem' }}>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>Destination</span>
            <strong style={{ color: 'var(--text)' }}>{destinationCity}</strong>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>Weight</span>
            <strong style={{ color: 'var(--text)' }}>{weightKg} kg</strong>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>Service</span>
            <strong style={{ color: 'var(--text)', textTransform: 'capitalize' }}>{serviceType}</strong>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>Charge</span>
            <strong style={{ color: 'var(--primary)' }}>₹{charge}</strong>
          </div>
        </div>
      </div>

      {status === 'booked' && (
        <div style={{ paddingTop: '4px' }}>
          <button
            type="button"
            className="btn btn-danger-soft"
            style={{ width: '100%' }}
            onClick={() => onCancel(trackingId)}
          >
            Cancel Shipment
          </button>
        </div>
      )}
    </div>
  );
}

export default ParcelCard;
