import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import StatusCard from '../components/StatusCard';
import { Users, Car, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-container">
      <HeroSection 
        title="Elevate Your Experience" 
        subtitle="Seamless navigation from arrival to departure. Smart coordination for the modern stadium."
        bgImage="/stadium_hero.png"
      >
        <button className="btn btn-primary" onClick={() => navigate('/parking')}>
          View Smart Parking
        </button>
        <button className="btn btn-secondary glass-panel" onClick={() => navigate('/exit')}>
          Exit Strategy
        </button>
      </HeroSection>

      <section className="dashboard-section">
        <h2 className="h2 font-light section-title">Live <span className="font-bold">Status</span></h2>
        <div className="status-grid">
          <StatusCard 
            title="Parking Capacity" 
            subtitle="Lot A is filling fast. Recommend routing to Lot B."
            statusValue="78%"
            statusColor="var(--color-warning)"
            icon={Car}
            onClick={() => navigate('/parking')}
          />
          <StatusCard 
            title="Current Attendance" 
            subtitle="Attendees scanned at gates."
            statusValue="45,210"
            statusColor="var(--text-primary)"
            icon={Users}
          />
          <StatusCard 
            title="System Alerts" 
            subtitle="Phased exiting begins at 22:45."
            statusValue="1 Active"
            statusColor="var(--color-accent)"
            icon={AlertTriangle}
            onClick={() => navigate('/exit')}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
