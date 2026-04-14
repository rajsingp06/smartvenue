import { useEffect, useState } from 'react';
import { MapPin, Navigation, Compass } from 'lucide-react';
import MapModal from '../components/MapModal';
import './Parking.css';

const parkingData = [
  { id: 'A', name: 'VIP North Lot', total: 500, available: 45, status: 'Full', color: 'var(--color-accent)' },
  { id: 'B', name: 'East General Parking', total: 1500, available: 890, status: 'Available', color: 'var(--color-success)', recommended: true },
  { id: 'C', name: 'South Overflow', total: 800, available: 750, status: 'Available', color: 'var(--color-success)' }
];

const Parking = () => {
  const [selectedLot, setSelectedLot] = useState(parkingData[1]);
  const [isMapOpen, setIsMapOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container parking-page">
      <div className="parking-hero">
        <h1 className="h1 font-bold text-main">Smart Parking</h1>
        <p className="body-large text-muted mt-2">Dynamic allocation based on real-time crowd and traffic data.</p>
      </div>

      <div className="parking-content">
        <div className="lots-list">
          <h2 className="h3 font-light mb-4">Select Zone</h2>
          {parkingData.map(lot => (
            <div 
              key={lot.id} 
              className={`lot-card glass-panel ${selectedLot.id === lot.id ? 'active' : ''}`}
              onClick={() => setSelectedLot(lot)}
            >
              <div className="lot-header">
                <div>
                  <h3 className="h4">{lot.name}</h3>
                  <span className="eyebrow" style={{ color: lot.color }}>{lot.status}</span>
                </div>
                {lot.recommended && (
                  <span className="recommended-badge">Recommended</span>
                )}
              </div>
              <div className="lot-progress-container">
                <div className="lot-progress-bar" style={{ 
                  width: `${((lot.total - lot.available) / lot.total) * 100}%`,
                  backgroundColor: lot.color 
                }}></div>
              </div>
              <div className="lot-footer eyebrow">
                <span>Total: {lot.total}</span>
                <span>Available: {lot.available}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="lot-detail glass-panel">
          <h2 className="h2 font-bold mb-4">{selectedLot.name} Details</h2>
          <div className="detail-stat">
            <Compass className="detail-icon" size={28} />
            <div>
              <div className="eyebrow">Optimal Route</div>
              <div className="h4 font-light">Via Expressway Gate 4</div>
            </div>
          </div>
          <div className="detail-stat mt-4">
            <Navigation className="detail-icon" size={28} />
            <div>
              <div className="eyebrow">Estimated Wait Time</div>
              <div className="h4 font-light">5 Minutes</div>
            </div>
          </div>
          
          <button 
            className="btn btn-primary mt-6 detail-action"
            onClick={() => setIsMapOpen(true)}
          >
            <MapPin size={18} style={{ marginRight: '8px' }} />
            Start Navigation
          </button>
        </div>
      </div>

      <MapModal 
        isOpen={isMapOpen} 
        onClose={() => setIsMapOpen(false)} 
        locationQuery={"Wankhede Stadium " + selectedLot.name} 
      />
    </div>
  );
};

export default Parking;
