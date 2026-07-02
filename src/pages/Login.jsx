import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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
    <AuthLayout
      eyebrow="Welcome back"
      title="Log in to MediCare"
      panelHeading="One account. Patient care and clinic operations."
      panelBody="Log in with a patient account to reach your dashboard, or an admin account to reach clinic operations — MediCare routes you automatically."
      stats={[
        { value: '24/7', label: 'Care team access' },
        { value: '4.9★', label: 'Patient satisfaction' },
        { value: '120+', label: 'Partner clinics' },
      ]}
    >
      {error && <div className="auth-error">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div style={{ marginBottom: 16 }}>
          <label className="label" htmlFor="email">Email address</label>
          <input className="input-field" id="email" name="email" type="email" placeholder="you@example.com"
                 value={form.email} onChange={onChange} autoComplete="email" />
          <span style={{ fontSize: 12, color: 'var(--gray-600)' }}>
            Try "admin@medicare.com" to preview the admin dashboard.
          </span>
        </div>
        <div style={{ marginBottom: 10 }}>
          <label className="label" htmlFor="password">Password</label>
          <input className="input-field" id="password" name="password" type="password" placeholder="Your password"
                 value={form.password} onChange={onChange} autoComplete="current-password" />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 22 }}>
          <a href="#reset" style={{ fontSize: 13, color: 'var(--blue-600)', fontWeight: 600 }}>Forgot password?</a>
        </div>
        <button className="btn btn-primary btn-block" type="submit">Log in</button>
      </form>
      <div className="auth-divider">or</div>
      <button className="btn btn-ghost btn-block" type="button">Continue with hospital SSO</button>
      <p className="auth-switch">New to MediCare? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}
