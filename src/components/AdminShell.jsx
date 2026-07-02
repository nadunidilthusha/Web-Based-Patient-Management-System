import { NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import './AdminShell.css';

const nav = [
  { to: '/admin', label: 'Dashboard', icon: 'grid' },
  { to: '/admin/doctors', label: 'Doctors', icon: 'stethoscope', soon: true },
  { to: '/admin/nurses', label: 'Nurses', icon: 'user', soon: true },
  { to: '/admin/patients', label: 'Patients', icon: 'users', soon: true },
  { to: '/admin/appointments', label: 'Appointments', icon: 'calendar', soon: true },
  { to: '/admin/lab-reports', label: 'Lab Reports', icon: 'flask', soon: true },
  { to: '/admin/payments', label: 'Payments', icon: 'card', soon: true },
  { to: '/admin/medical-records', label: 'Medical Records', icon: 'file', soon: true },
  { to: '/admin/settings', label: 'Settings', icon: 'settings', soon: true },
  { to: '/admin/reports', label: 'Reports', icon: 'chart', soon: true },
];

const icons = {
  grid: <path d="M4 5h6v6H4V5Zm10 0h6v6h-6V5ZM4 15h6v6H4v-6Zm10 0h6v6h-6v-6Z" />,
  stethoscope: <path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2M20 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" />,
  users: <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
  calendar: <path d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" />,
  flask: <path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3M7 15h10" />,
  card: <path d="M3 8h18M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 9h4" />,
  file: <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v5h5" />,
  settings: <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-3a8 8 0 0 0-.15-1.5l2-1.5-2-3.5-2.3.9a8 8 0 0 0-2.6-1.5L14.5 2h-5l-.45 2.4a8 8 0 0 0-2.6 1.5l-2.3-.9-2 3.5 2 1.5A8 8 0 0 0 4 12c0 .5.05 1 .15 1.5l-2 1.5 2 3.5 2.3-.9c.75.65 1.63 1.16 2.6 1.5L9.5 22h5l.45-2.4a8 8 0 0 0 2.6-1.5l2.3.9 2-3.5-2-1.5c.1-.5.15-1 .15-1.5Z" />,
  chart: <path d="M4 20V10M12 20V4M20 20v-7" />,
};

function Icon({ name }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

export default function AdminShell({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="ashell">
      <aside className="ashell-sidebar">
        <div className="ashell-brand"><Logo /></div>
        <nav className="ashell-nav">
          {nav.map((item) =>
            item.soon ? (
              <span key={item.to} className="ashell-link soon" title="Coming soon">
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </span>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) => 'ashell-link' + (isActive ? ' active' : '')}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            )
          )}
        </nav>
        <button className="ashell-logout" onClick={onLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Logout
        </button>
      </aside>

      <div className="ashell-main">
        <header className="ashell-topbar">
          <div>
            <h1 className="ashell-title">{title}</h1>
            {subtitle && <p className="ashell-subtitle">{subtitle}</p>}
          </div>
          <div className="ashell-topbar-right">
            <button className="ashell-icon-btn" aria-label="Notifications">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="ashell-user">
              <div className="ashell-avatar">{(user?.name || 'Admin User').split(' ').map((p) => p[0]).slice(0, 2).join('')}</div>
              <span>{user?.name || 'Admin User'}</span>
            </div>
          </div>
        </header>

        <main className="ashell-content">{children}</main>

        <footer className="ashell-footer">
          <span>© 2026 Medicare Inc.</span>
          <div className="ashell-footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#support">Support Center</a>
            <a href="#contact">Contact Us</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
