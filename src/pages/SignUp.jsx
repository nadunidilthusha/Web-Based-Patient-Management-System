import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
// Drop your image in src/assets and uncomment the next line to use a real photo:
// import signupPhoto from '../assets/signup-photo.jpg';

export default function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', agree: false });
  const [error, setError] = useState('');

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError('Fill in your name, email, and password to continue.');
      return;
    }
    if (!form.agree) {
      setError('Please agree to the terms & conditions to continue.');
      return;
    }
    const account = signup(form);
    navigate(account.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <AuthLayout title="Get Started Now" /* image={signupPhoto} */>
      {error && <div className="auth-error">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="name">Name</label>
          <input className="input-field" id="name" name="name" placeholder="Jordan Rivera"
                 value={form.name} onChange={onChange} autoComplete="name" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="phone">Contact number</label>
          <input className="input-field" id="phone" name="phone" placeholder="+1 (555) 000-0000"
                 value={form.phone} onChange={onChange} autoComplete="tel" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="email">Email address</label>
          <input className="input-field" id="email" name="email" type="email" placeholder="you@example.com"
                 value={form.email} onChange={onChange} autoComplete="email" />
        </div>
        <div style={{ marginBottom: 4 }}>
          <label className="label" htmlFor="password">Password</label>
          <input className="input-field" id="password" name="password" type="password" placeholder="At least 8 characters"
                 value={form.password} onChange={onChange} autoComplete="new-password" />
        </div>
        <p style={{ fontSize: 11.5, color: 'var(--gray-600)', margin: '4px 0 14px' }}>
          Tip: use an email containing "admin" to preview the admin dashboard.
        </p>

        <label className="auth-checkbox-row">
          <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} />
          I agree to the <a href="#terms">terms &amp; conditions</a>
        </label>

        <button className="btn btn-dark btn-block" type="submit">Sign up</button>
      </form>
      <div className="auth-divider">Or</div>
      <div className="social-row">
        <button className="social-btn" type="button">
          <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.1 3.5-8.8Z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.1-4 1.1-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.4 7.4 24 12 24Z"/><path fill="#FBBC05" d="M5.4 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.4C.5 8.3 0 10.1 0 12s.5 3.7 1.4 5.4l4-3.1Z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.6 1.4 6.6l4 3.1c.9-2.8 3.5-4.9 6.6-4.9Z"/></svg>
          Sign up with Google
        </button>
        <button className="social-btn" type="button">
          <svg width="14" height="16" viewBox="0 0 384 512"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 0 184.8 0 273.5c0 25.8 4.7 52.5 14.1 80.1 12.5 36.7 57.6 126.7 104.7 125.2 24.7-.6 42.1-17.5 74.3-17.5 31.3 0 47.4 17.5 74.9 17.5 47.5-.7 88.2-82.7 100.1-119.5-63.7-30-49.4-88-49.4-90.6zM255.7 84.5c26.9-32 24.5-61.2 23.7-71.7-23.8 1.4-51.4 16.4-67.2 34.9-17.4 19.6-27.6 43.9-25.4 71.2 26 2 49.7-11.4 68.9-34.4z"/></svg>
          Sign up with Apple
        </button>
      </div>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthLayout>
  );
}
