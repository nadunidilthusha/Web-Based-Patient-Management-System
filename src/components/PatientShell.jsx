import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Logo from './Logo';
import NotificationPanel from './NotificationPanel';
import { useAuth } from '../context/AuthContext';
import './PatientShell.css';

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: 'grid' },
  { to: '/appointments', label: 'Appointments', icon: 'calendar' },
  { to: '/records', label: 'Medical Records', icon: 'file' },
  { to: '/prescriptions', label: 'Prescriptions', icon: 'pill', soon: true },
  { to: '/lab-reports', label: 'Lab Reports', icon: 'flask', soon: true },
  { to: '/payments', label: 'Payments', icon: 'card' },
];

const icons = {
  grid: <path d="M4 5h6v6H4V5Zm10 0h6v6h-6V5ZM4 15h6v6H4v-6Zm10 0h6v6h-6v-6Z" />,
  calendar: <path d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" />,
  file: <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v5h5" />,
  pill: <path d="M4.9 14.1 14.1 4.9a4.5 4.5 0 1 1 6.4 6.4L11.3 20.4a4.5 4.5 0 1 1-6.4-6.3ZM9 9l6 6" />,
  flask: <path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3M7 15h10" />,
  card: <path d="M3 8h18M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 9h4" />,
};

function Icon({ name }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

export default function PatientShell({ title, breadcrumb, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = (user?.name || 'Patient')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="pshell">
      <aside className="pshell-sidebar">
        <div className="pshell-brand"><Logo /></div>
        <nav className="pshell-nav">
          {nav.map((item) =>
            item.soon ? (
              <span key={item.to} className="pshell-link soon" title="Coming soon">
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </span>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => 'pshell-link' + (isActive ? ' active' : '')}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            )
          )}
        </nav>
        <button className="pshell-logout" onClick={onLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Logout
        </button>
      </aside>

      <div className="pshell-main">
        <header className="pshell-topbar">
          <div>
            <h1 className="pshell-title">{title}</h1>
            {breadcrumb && <p className="pshell-breadcrumb">{breadcrumb}</p>}
          </div>
          <div className="pshell-topbar-right" style={{ position: 'relative' }}>
            <button className="pshell-icon-btn" aria-label="Notifications" onClick={() => setShowNotif((s) => !s)}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="pshell-user">
              <div className="pshell-avatar">{initials}</div>
              <span>{user?.name || 'Patient'}</span>
            </div>
            {showNotif && <NotificationPanel onClose={() => setShowNotif(false)} />}
          </div>
        </header>

        <main className="pshell-content">{children}</main>

        <footer className="pshell-footer">
          <span>© 2026 Medicare Inc.</span>
          <div className="pshell-footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#support">Support Center</a>
            <a href="#contact">Contact Us</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
