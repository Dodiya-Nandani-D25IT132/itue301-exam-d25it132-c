function AgentPanel() {
  const steps = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Agent Panel</h1>
        <p className="page-subtitle">
          Logistics workspace for delivery agents to manage parcel milestones and hub availability.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span className="brand-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </span>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Parcel Status Updates</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
            Status updates placeholder: Delivery agents advance parcels strictly forward along the delivery pipeline.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {steps.map((step, idx) => (
              <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span className="pill-badge" style={{ backgroundColor: 'var(--primary-soft)', color: 'var(--primary)' }}>
                  {step}
                </span>
                {idx < steps.length - 1 && (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>→</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span className="brand-icon" style={{ backgroundColor: 'var(--accent-soft)', color: '#2F6F68' }} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Hub Operations</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Hub operations placeholder: Agents can toggle hub operational status via{' '}
            <code>PATCH /api/v1/hubs/:id</code>, automatically invalidating the cached hub list.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AgentPanel;
