import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError('Fill in your name, email, and password to continue.');
      return;
    }
    const account = signup(form);
    navigate(account.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <AuthLayout
      eyebrow="Create account"
      title="Set up your MediCare account"
      panelHeading="Care coordination that keeps up with your day."
      panelBody="Book visits, message your care team, and track results — all from one dashboard built for patients and clinics alike."
      stats={[
        { value: '12', label: 'Upcoming visits tracked' },
        { value: '3', label: 'Care teams connected' },
        { value: '98,400', label: 'Records secured' },
      ]}
    >
      {error && <div className="auth-error">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div style={{ marginBottom: 16 }}>
          <label className="label" htmlFor="name">Full name</label>
          <input className="input-field" id="name" name="name" placeholder="Jordan Rivera"
                 value={form.name} onChange={onChange} autoComplete="name" />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label className="label" htmlFor="email">Email address</label>
          <input className="input-field" id="email" name="email" type="email" placeholder="you@example.com"
                 value={form.email} onChange={onChange} autoComplete="email" />
          <span style={{ fontSize: 12, color: 'var(--gray-600)' }}>
            Tip: use an email containing "admin" to preview the admin dashboard.
          </span>
        </div>
        <div style={{ marginBottom: 22 }}>
          <label className="label" htmlFor="password">Password</label>
          <input className="input-field" id="password" name="password" type="password" placeholder="At least 8 characters"
                 value={form.password} onChange={onChange} autoComplete="new-password" />
        </div>
        <button className="btn btn-primary btn-block" type="submit">Create account</button>
      </form>
      <div className="auth-divider">or</div>
      <button className="btn btn-ghost btn-block" type="button">Continue with hospital SSO</button>
      <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}
