import Logo from './Logo';
import './AuthLayout.css';

export default function AuthLayout({ title, subtitle, children, image }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-form-side">
          <div className="auth-form-inner">
            <Logo />
            <h1 className="auth-title">{title}</h1>
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
            {children}
          </div>
        </div>
        <div className="auth-visual-side">
          {image ? (
            <img src={image} alt="" className="auth-visual-photo" />
          ) : (
          <svg className="auth-visual-art" viewBox="0 0 420 520" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#12203F" />
                <stop offset="100%" stopColor="#0A1830" />
              </linearGradient>
              <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EAF1FF" />
                <stop offset="100%" stopColor="#CFE0FF" />
              </linearGradient>
              <radialGradient id="glow" cx="50%" cy="20%" r="70%">
                <stop offset="0%" stopColor="rgba(79,134,255,.45)" />
                <stop offset="100%" stopColor="rgba(79,134,255,0)" />
              </radialGradient>
            </defs>
            <rect width="420" height="520" fill="url(#skyGrad)" />
            <circle cx="210" cy="90" r="220" fill="url(#glow)" />

            {/* monitor stand */}
            <rect x="180" y="330" width="60" height="14" rx="4" fill="#1B2C50" />
            <rect x="204" y="300" width="12" height="34" fill="#1B2C50" />

            {/* monitor frame */}
            <rect x="70" y="120" width="280" height="190" rx="14" fill="#101E3D" stroke="#2C4176" strokeWidth="2" />
            <rect x="86" y="136" width="248" height="158" rx="6" fill="url(#screenGrad)" />

            {/* dashboard mock content */}
            <rect x="98" y="148" width="70" height="10" rx="3" fill="#2F6FED" opacity=".85" />
            <rect x="98" y="164" width="46" height="6" rx="3" fill="#9DB6E8" />
            <rect x="98" y="182" width="100" height="46" rx="6" fill="#fff" />
            <rect x="106" y="190" width="60" height="6" rx="3" fill="#2F6FED" />
            <rect x="106" y="202" width="80" height="6" rx="3" fill="#C7D6F5" />
            <rect x="106" y="212" width="40" height="6" rx="3" fill="#C7D6F5" />
            <rect x="208" y="182" width="112" height="90" rx="6" fill="#fff" />
            <rect x="216" y="192" width="50" height="8" rx="3" fill="#12203F" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={216 + i * 16} y={236 - (i % 3) * 12} width="10" height={12 + (i % 3) * 12} rx="2" fill="#4F86FF" />
            ))}
            <rect x="98" y="240" width="100" height="34" rx="6" fill="#fff" />
            <circle cx="118" cy="257" r="12" fill="none" stroke="#2F6FED" strokeWidth="4" />
            <path d="M118 257 L118 247 A10 10 0 0 1 128 257 Z" fill="#4F86FF" />
            <rect x="140" y="250" width="48" height="6" rx="3" fill="#C7D6F5" />
            <rect x="140" y="260" width="34" height="6" rx="3" fill="#C7D6F5" />

            {/* keyboard */}
            <rect x="150" y="344" width="120" height="14" rx="4" fill="#16244A" />

            {/* person silhouette */}
            <path d="M120 520 L120 430 Q120 400 150 392 L170 385 Q210 400 250 385 L270 392 Q300 400 300 430 L300 520 Z" fill="#16264D" />
            <circle cx="210" cy="352" r="34" fill="#1E3260" />

            {/* floating chips */}
            <g opacity=".9">
              <rect x="46" y="200" width="66" height="24" rx="12" fill="#122349" stroke="#3A579C" strokeWidth="1" />
              <circle cx="60" cy="212" r="5" fill="#12B76A" />
              <rect x="330" y="230" width="64" height="24" rx="12" fill="#122349" stroke="#3A579C" strokeWidth="1" />
              <circle cx="344" cy="242" r="5" fill="#4F86FF" />
            </g>
          </svg>
          )}
        </div>
      </div>
    </div>
  );
}
