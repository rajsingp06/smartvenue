import { useEffect, useState } from 'react';
import { Clock, ArrowRight, Map, TrainFront, Bus } from 'lucide-react';
import MapModal from '../components/MapModal';
import './ExitGuide.css';

const exitPhases = [
  { id: 1, section: 'Lower Level 100s', time: '22:45', status: 'In Progress', active: true },
  { id: 2, section: 'Mid Level 200s', time: '23:00', status: 'Standby', active: false },
  { id: 3, section: 'Upper Level 300s', time: '23:15', status: 'Standby', active: false },
  { id: 4, section: 'Suites & VIP', time: 'Priority', status: 'Clear', active: false },
];

const ExitGuide = () => {
  const [isMapOpen, setIsMapOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container exit-page">
      <div className="exit-hero">
        <h1 className="h1 font-bold text-main">Exit Optimization</h1>
        <p className="body-large text-muted mt-2">To ensure a smooth departure, please follow the phased exit plan below.</p>
      </div>

      <div className="exit-content">
        <div className="phases-panel">
          <h2 className="h3 font-light mb-4">Phased Departure</h2>
          <div className="phases-timeline">
            {exitPhases.map((phase, index) => (
              <div key={phase.id} className={`phase-item ${phase.active ? 'active' : ''}`}>
                <div className="phase-marker">
                  <div className="phase-dot"></div>
                  {index !== exitPhases.length - 1 && <div className="phase-line"></div>}
                </div>
                <div className="phase-details glass-panel">
                  <div className="phase-time h4 font-bold">{phase.time}</div>
                  <div className="phase-info">
                    <h3 className="h4">{phase.section}</h3>
                    <span className={`status-badge ${phase.active ? 'status-active' : ''}`}>{phase.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="transport-panel glass-panel">
          <h2 className="h3 font-light mb-4">Transport Updates</h2>
          
          <div className="transport-card">
            <TrainFront size={24} className="transport-icon" />
            <div className="transport-info">
              <h4 className="h4 font-bold">Metro City Line</h4>
              <p className="body-small text-muted">Running every 5 mins. Normal service.</p>
            </div>
            <div className="transport-time h3 font-light">3 min</div>
          </div>
          
          <div className="transport-card">
            <Bus size={24} className="transport-icon" />
            <div className="transport-info">
              <h4 className="h4 font-bold">Express Shuttles</h4>
              <p className="body-small text-muted">Boarding at Gate C.</p>
            </div>
            <div className="transport-time h3 font-light">Now</div>
          </div>
          
          <button 
            className="btn btn-secondary mt-6" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}
            onClick={() => setIsMapOpen(true)}
          >
            <Map size={18} /> View Dynamic Map
          </button>
        </div>
      </div>

      <MapModal 
        isOpen={isMapOpen} 
        onClose={() => setIsMapOpen(false)} 
        locationQuery="Wankhede Stadium, Mumbai" 
      />
    </div>
  );
};

export default ExitGuide;
