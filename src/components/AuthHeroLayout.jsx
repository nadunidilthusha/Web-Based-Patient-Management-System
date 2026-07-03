import './AuthHeroLayout.css';

// Drop your files in src/assets and pass them as props, e.g.:
//   import heroImage from '../assets/hero-doctors.png';
//   import logoMark from '../assets/logo.png';
//   <AuthHeroLayout heroImage={heroImage} logoMark={logoMark} ...>
export default function AuthHeroLayout({ heroImage, logoMark, title, children }) {
  return (
    <div className="hero-page">
      <div className="hero-card">
        {/* LEFT: marketing / hero panel */}
        <div className="hero-panel">
          <div className="hero-panel-top"></div>

          {/* Photo */}
          <div className="hero-photo-wrap">
            {heroImage ? (
              <img src={heroImage} alt="Care team" className="hero-photo" />
            ) : (
              <div className="hero-photo-placeholder">
                Paste your hero photo path in src/assets and pass it via the heroImage prop
              </div>
            )}
          </div>
         
                 </div>

        {/* RIGHT: form panel */}
        <div className="hero-form-panel">
          <div className="hero-form-inner">
            <div className="hero-form-logo">
              {logoMark ? (
                <img src={logoMark} alt="MediCare+" className="hero-form-logo-img" />
              ) : (
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2 4 5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V5l-8-3Z" fill="#0EA5A0" />
                  <path d="M12 7v10M7 12h10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
              <span className="hero-form-logo-text">
                MediCare<span className="plus">+</span>
              </span>
            </div>
            <p className="hero-form-tagline">Smart Care, Better Health...</p>

            <h2 className="hero-form-title">{title}</h2>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function IconShield() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconChart() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20V10M12 20V4M20 20v-7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconShieldSmall() { return <IconShield />; }
function IconChartSmall() { return <IconChart />; }
function IconLockSmall() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V7a4 4 0 1 1 8 0v4" strokeLinecap="round" /></svg>;
}
function IconGearSmall() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.64a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.36 9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z" /></svg>;
}