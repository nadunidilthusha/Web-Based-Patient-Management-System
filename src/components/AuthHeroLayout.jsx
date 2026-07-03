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
          <div className="hero-panel-top">
            <div className="hero-logo">
              {logoMark ? (
                <img src={logoMark} alt="MediCare+" className="hero-logo-img" />
              ) : (
                <span className="hero-logo-fallback">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2 4 5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V5l-8-3Z" fill="#0EA5A0" />
                    <path d="M12 7v10M7 12h10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              )}
              <span className="hero-logo-text">MediCare<span className="plus">+</span></span>
            </div>
          </div>

          <h1 className="hero-headline">
            Smart<br />Healthcare.<br /><span className="accent">Better</span><br /><span className="accent">Tomorrow.</span>
          </h1>
          <p className="hero-tagline">MediCare+ Hospital Management System</p>
          <p className="hero-subtagline">Simplifying Healthcare. Enhancing Lives.</p>

          <div className="hero-feature-grid">
            <div className="hero-feature-card">
              <span className="hero-feature-icon"><IconUsers /></span>
              Patient Management
            </div>
            <div className="hero-feature-card">
              <span className="hero-feature-icon"><IconCalendar /></span>
              Appointment Booking
            </div>
            <div className="hero-feature-card">
              <span className="hero-feature-icon"><IconFile /></span>
              Medical Records
            </div>
            <div className="hero-feature-card">
              <span className="hero-feature-icon"><IconChart /></span>
              Billing &amp; Reports
            </div>
            <div className="hero-feature-card">
              <span className="hero-feature-icon"><IconShield /></span>
              Secure &amp; Reliable
            </div>
          </div>

          <div className="hero-book-card">
            <span className="hero-book-icon"><IconCalendar light /></span>
            <div style={{ flex: 1 }}>
              <strong>Book Appointment Online</strong>
              <p>Quick, Easy, Hassle-Free</p>
            </div>
            <button type="button" className="hero-book-btn">Book Now →</button>
          </div>

          {/* Photo + floating mini dashboard */}
          <div className="hero-photo-wrap">
            {heroImage ? (
              <img src={heroImage} alt="Care team" className="hero-photo" />
            ) : (
              <div className="hero-photo-placeholder">Paste your hero photo path in src/assets and pass it via the heroImage prop</div>
            )}
            <div className="hero-mini-dashboard">
              <div className="hero-mini-row">
                <div><strong>1,245</strong><span>Patients</span></div>
                <div><strong>320</strong><span>Appointments</span></div>
              </div>
              <div className="hero-mini-row">
                <div><strong>45</strong><span>Doctors</span></div>
                <div><strong>₹2,45,000</strong><span>Revenue</span></div>
              </div>
              <svg className="hero-mini-chart" viewBox="0 0 100 24" preserveAspectRatio="none">
                <polyline points="0,18 15,10 30,14 45,4 60,12 75,6 100,10" fill="none" stroke="#2F6FED" strokeWidth="2" />
              </svg>
            </div>
          </div>

          <div className="hero-footer-strip">
            <div><IconShieldSmall /> Better Patient Experience</div>
            <div><IconChartSmall /> Smarter Operations</div>
            <div><IconLockSmall /> Data Security &amp; Compliance</div>
            <div><IconGearSmall /> Streamlined Workflow</div>
          </div>
        </div>

        {/* RIGHT: form panel */}
        <div className="hero-form-panel">
          <div className="hero-form-inner">
            <div className="hero-form-logo">
              {logoMark ? (
                <img src={logoMark} alt="MediCare+" className="hero-form-logo-img" />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2 4 5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V5l-8-3Z" fill="#0EA5A0" />
                  <path d="M12 7v10M7 12h10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
              <span className="hero-form-logo-text">MediCare<span className="plus">+</span></span>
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

function IconUsers() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconCalendar({ light }) {
  return <svg width={light ? 20 : 16} height={light ? 20 : 16} viewBox="0 0 24 24" fill="none" stroke={light ? '#fff' : 'currentColor'} strokeWidth="1.8"><path d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconFile() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v5h5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconChart() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20V10M12 20V4M20 20v-7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconShield() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function IconShieldSmall() { return <IconShield />; }
function IconChartSmall() { return <IconChart />; }
function IconLockSmall() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V7a4 4 0 1 1 8 0v4" strokeLinecap="round" /></svg>;
}
function IconGearSmall() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.64a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.36 9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z" /></svg>;
}
