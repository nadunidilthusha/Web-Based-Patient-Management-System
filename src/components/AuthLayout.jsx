import Logo from './Logo';
import './AuthLayout.css';

export default function AuthLayout({ eyebrow, title, children, panelHeading, panelBody, stats }) {
  return (
    <div className="auth-shell">
      <div className="auth-form-side">
        <div className="auth-form-inner">
          <Logo />
          <p className="auth-eyebrow">{eyebrow}</p>
          <h1 className="auth-title">{title}</h1>
          {children}
        </div>
      </div>
      <div className="auth-visual-side">
        <div className="auth-visual-glow" />
        <div className="auth-visual-content">
          <h2>{panelHeading}</h2>
          <p>{panelBody}</p>
          <div className="auth-stat-row">
            {stats.map((s) => (
              <div key={s.label} className="auth-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
