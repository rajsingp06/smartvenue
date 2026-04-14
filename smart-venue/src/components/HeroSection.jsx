import './HeroSection.css';

const HeroSection = ({ title, subtitle, bgImage, children }) => {
  return (
    <section 
      className="hero" 
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="h1 text-main font-bold hero-title">{title}</h1>
        {subtitle && <p className="h4 text-muted hero-subtitle font-light">{subtitle}</p>}
        {children && <div className="hero-actions">{children}</div>}
      </div>
    </section>
  );
};

export default HeroSection;
