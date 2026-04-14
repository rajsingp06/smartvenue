import { X } from 'lucide-react';
import './MapModal.css';

const MapModal = ({ isOpen, onClose, locationQuery }) => {
  if (!isOpen) return null;

  return (
    <div className="map-modal-overlay">
      <div className="map-modal-content glass-panel">
        <div className="map-modal-header">
          <h3 className="h3 font-bold">Dynamic Venue Map</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close map">
            <X size={24} />
          </button>
        </div>
        <div className="map-modal-body">
          <iframe 
            width="100%" 
            height="100%" 
            style={{ border: 0, borderRadius: '8px' }} 
            loading="lazy" 
            allowFullScreen 
            title="Dynamic Map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(locationQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default MapModal;
