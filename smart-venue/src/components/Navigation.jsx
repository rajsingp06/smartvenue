import { Link, useLocation } from 'react-router-dom';
import { Car, LogOut, LayoutDashboard } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <header className="navigation glass-panel">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-link">
            <span className="h4 font-bold text-main">VENUE</span>
            <span className="h4 font-light text-muted" style={{ marginLeft: '4px' }}>SYNC</span>
          </Link>
        </div>
        
        <nav className="nav-links">
          <Link 
            to="/" 
            className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
          >
            <LayoutDashboard size={20} />
            <span className="eyebrow">Dashboard</span>
          </Link>
          <Link 
            to="/parking" 
            className={`nav-item ${location.pathname === '/parking' ? 'active' : ''}`}
          >
            <Car size={20} />
            <span className="eyebrow">Smart Parking</span>
          </Link>
          <Link 
            to="/exit" 
            className={`nav-item ${location.pathname === '/exit' ? 'active' : ''}`}
          >
            <LogOut size={20} />
            <span className="eyebrow">Exit Guide</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
