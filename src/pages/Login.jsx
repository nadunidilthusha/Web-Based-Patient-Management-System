import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthHeroLayout from '../components/AuthHeroLayout';
import { useAuth } from '../context/AuthContext';

// To use your own images:
//   import heroImage from '../assets/hero-doctors.png';
//   import logoMark from '../assets/logo.png';
// then pass them below: <AuthHeroLayout heroImage={heroImage} logoMark={logoMark} ...>

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [error, setError] = useState('');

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
    // Role-based auto-forward: admin accounts land on the admin dashboard,
    // every other account lands on the patient dashboard.
    navigate(account.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <AuthHeroLayout title="Welcome Back!">
      {error && <div className="auth-error">{error}</div>}
      <p style={{ fontSize: 12.5, color: 'var(--gray-600)', marginTop: -8, marginBottom: 18 }}>
        Sign in to continue to your account.
      </p>
      <form onSubmit={onSubmit} noValidate>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="email">Email Address</label>
          <input className="input-field" id="email" name="email" type="email" placeholder="Enter your Email"
                 value={form.email} onChange={onChange} autoComplete="email" />
          <span style={{ fontSize: 11, color: 'var(--gray-600)' }}>
            Try "admin@medicare.com" to preview the admin dashboard.
          </span>
        </div>
        <div style={{ marginBottom: 10 }}>
          <label className="label" htmlFor="password">Password</label>
          <input className="input-field" id="password" name="password" type="password" placeholder="••••••••"
                 value={form.password} onChange={onChange} autoComplete="current-password" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <label className="auth-checkbox-row" style={{ marginBottom: 0 }}>
            <input type="checkbox" name="remember" checked={form.remember} onChange={onChange} />
            Remember me
          </label>
          <a href="#reset" style={{ fontSize: 12.5, color: 'var(--blue-600)', fontWeight: 600 }}>Forgot Password?</a>
        </div>

        <button className="btn btn-primary btn-block" type="submit">Login</button>
      </form>
      <div className="auth-divider">or sign in with</div>
      <div className="social-row">
        <button className="social-btn" type="button">Google</button>
        <button className="social-btn" type="button">Microsoft</button>
      </div>
      <p className="auth-switch">Don't have an account? <Link to="/signup">Register here</Link></p>
    </AuthHeroLayout>
  );
}
