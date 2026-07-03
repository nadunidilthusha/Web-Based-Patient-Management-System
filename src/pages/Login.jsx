import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthHeroLayout from '../components/AuthHeroLayout';
import SocialAuthButtons from '../components/SocialAuthButtons';
import { useAuth } from '../context/AuthContext';
import sidePhoto from '../assets/side.png';

// FIXED: proper import instead of /src path
import logo from '../assets/logo.png';

const LOGO_PATH = logo;

function MailIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function LockIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V7a4 4 0 1 1 8 0v4" strokeLinecap="round" /></svg>;
}

function EyeIcon({ off }) {
  return off ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.5 5.2A9.8 9.8 0 0 1 12 5c6 0 9.5 7 9.5 7a13.4 13.4 0 0 1-3.1 3.9M6.6 6.6C4 8.4 2.5 12 2.5 12S6 19 12 19c1.1 0 2.1-.2 3-.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="12" r="3" /></svg>
  );
}

const iconStyle = {
  position: 'absolute',
  top: '50%',
  left: 12,
  transform: 'translateY(-50%)',
  display: 'flex',
  alignItems: 'center',
  color: '#98A2B3',
  pointerEvents: 'none',
  zIndex: 2,
};

const toggleStyle = {
  position: 'absolute',
  top: '50%',
  right: 12,
  transform: 'translateY(-50%)',
  background: 'none',
  border: 'none',
  padding: 0,
  margin: 0,
  color: '#98A2B3',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  zIndex: 2,
};

const wrapStyle = { position: 'relative', width: '100%' };

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Enter your email and password to log in.');
      return;
    }
    const account = login(form);
    navigate(account.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <AuthHeroLayout title="Welcome Back!" heroImage={sidePhoto} logoMark={LOGO_PATH}>
      {error && <div className="auth-error">{error}</div>}
      <p style={{ fontSize: 12.5, color: 'var(--gray-600)', marginTop: -8, marginBottom: 18 }}>
        Sign in to continue to your account.
      </p>

      <form onSubmit={onSubmit} noValidate>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="email">Email Address</label>
          <div className="hero-input-wrap" style={wrapStyle}>
            <span className="hero-input-icon" style={iconStyle}>
              <MailIcon />
            </span>
            <input
              className="input-field"
              style={{ paddingLeft: 36, boxSizing: 'border-box', width: '100%' }}
              id="email"
              name="email"
              type="email"
              placeholder="Enter your Email"
              value={form.email}
              onChange={onChange}
              autoComplete="email"
            />
          </div>
          <span style={{ fontSize: 11, color: 'var(--gray-600)' }}>
            Try "admin@medicare.com" to preview the admin dashboard.
          </span>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label className="label" htmlFor="password">Password</label>
          <div className="hero-input-wrap" style={wrapStyle}>
            <span className="hero-input-icon" style={iconStyle}>
              <LockIcon />
            </span>
            <input
              className="input-field"
              style={{ paddingLeft: 36, paddingRight: 40, boxSizing: 'border-box', width: '100%' }}
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              onChange={onChange}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="hero-input-toggle"
              style={toggleStyle}
              onClick={() => setShowPassword((s) => !s)}
            >
              <EyeIcon off={showPassword} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, marginTop: 14 }}>
          <label className="hero-remember-row" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className={`hero-toggle-switch ${form.remember ? 'on' : ''}`}
              onClick={() => setForm({ ...form, remember: !form.remember })}
            />
            Remember me
          </label>

          <a href="#reset" style={{ fontSize: 12.5, color: 'var(--blue-600)', fontWeight: 600 }}>
            Forgot Password?
          </a>
        </div>

        <button className="btn btn-primary btn-block" type="submit">Login</button>
      </form>

      <SocialAuthButtons label="or sign in with" />

      <p className="auth-switch">
        Don't have an account? <Link to="/signup">Register here</Link>
      </p>
    </AuthHeroLayout>
  );
}