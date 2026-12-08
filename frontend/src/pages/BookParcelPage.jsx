import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadHubs() {
      try {
        const res = await fetch(`${API_URL}/hubs`);
        const data = await res.json();
        if (res.ok && Array.isArray(data.data)) {
          setHubs(data.data);
          const firstOperational = data.data.find((h) => h.isOperational);
          if (firstOperational) {
            setOriginHubId(firstOperational._id);
          }
        }
      } catch (err) {
        console.error('Failed to load hubs:', err);
      }
    }
    loadHubs();
  }, []);

  // Derived during render from weightKg and serviceType (not stored in separate state)
  const numericWeight = parseFloat(weightKg);
  const estimatedCharge =
    !Number.isNaN(numericWeight) && numericWeight > 0
      ? Math.round((50 + 20 * numericWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to book parcel');
      }

      setBookedTrackingId(data.data.trackingId);
      setDestinationCity('');
      setWeightKg('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Book a Parcel</h1>
        <p className="page-subtitle">
          Select an origin hub, enter package details, and get an instant fare estimate.
        </p>
      </div>

      <div className="book-grid">
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <div className="form-section-title">Route Details</div>

              <div className="form-group">
                <label htmlFor="originHub">Origin Hub</label>
                <select
                  id="originHub"
                  className="form-control"
                  value={originHubId}
                  onChange={(e) => setOriginHubId(e.target.value)}
                  required
                >
                  <option value="">-- Select Hub --</option>
                  {hubs.map((hub) => (
                    <option key={hub._id} value={hub._id}>
                      {hub.name} ({hub.city}) {!hub.isOperational ? '[Inactive]' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="destinationCity">Destination City</label>
                <input
                  id="destinationCity"
                  type="text"
                  className="form-control"
                  value={destinationCity}
                  onChange={(e) => setDestinationCity(e.target.value)}
                  placeholder="e.g. Vadodara"
                  required
                />
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-title">Package & Service</div>

              <div className="form-group">
                <label htmlFor="weightKg">Weight (kg)</label>
                <input
                  id="weightKg"
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="30"
                  className="form-control"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  placeholder="0.1 – 30 kg"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="serviceType">Service Type</label>
                <select
                  id="serviceType"
                  className="form-control"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                >
                  <option value="standard">Standard Delivery</option>
                  <option value="express">Express Delivery (1.5×)</option>
                </select>
              </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {bookedTrackingId && (
              <div className="alert alert-success">
                <span>
                  Parcel booked! Tracking ID: <strong>{bookedTrackingId}</strong>
                </span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{ width: '100%', padding: '12px', fontSize: '1rem' }}
            >
              {submitting ? 'Booking Parcel...' : 'Confirm & Book Parcel'}
            </button>
          </form>
        </div>

        <div className="price-summary-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Fare Summary
            </span>
            {serviceType === 'express' ? (
              <span className="express-tag">EXPRESS</span>
            ) : (
              <span className="pill-badge" style={{ backgroundColor: 'var(--accent-soft)', color: '#2F6F68' }}>
                Standard
              </span>
            )}
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Estimated charge</p>
          <div className="price-amount">₹{estimatedCharge}</div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px', fontSize: '0.88rem', color: 'var(--text-muted)', display: 'grid', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Base fare</span>
              <strong style={{ color: 'var(--text)' }}>₹50</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Weight rate</span>
              <strong style={{ color: 'var(--text)' }}>₹20 / kg</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Service multiplier</span>
              <strong style={{ color: 'var(--text)' }}>{serviceType === 'express' ? '1.5×' : '1.0×'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookParcelPage;
