import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthHeroLayout from '../components/AuthHeroLayout';
import SocialAuthButtons from '../components/SocialAuthButtons';
import { useAuth } from '../context/AuthContext';

// To use your own images:
//   import heroImage from '../assets/hero-doctors.png';
//   import logoMark from '../assets/logo.png';
// then pass them below: <AuthHeroLayout heroImage={heroImage} logoMark={logoMark} ...>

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
      setError('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    const account = signup(form);
    // Role-based auto-forward: admin accounts land on the admin dashboard,
    // every other account lands on the patient dashboard.
    navigate(account.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <AuthHeroLayout title="Get Started">
      {error && <div className="auth-error">{error}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="name">Full Name</label>
          <input className="input-field" id="name" name="name" placeholder="John Doe"
                 value={form.name} onChange={onChange} autoComplete="name" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="email">Email</label>
          <input className="input-field" id="email" name="email" type="email" placeholder="john.doe@gmail.com"
                 value={form.email} onChange={onChange} autoComplete="email" />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="label" htmlFor="phone">Contact Number</label>
          <input className="input-field" id="phone" name="phone" placeholder="Enter your Number"
                 value={form.phone} onChange={onChange} autoComplete="tel" />
        </div>
        <div style={{ marginBottom: 4 }}>
          <label className="label" htmlFor="password">Password</label>
          <input className="input-field" id="password" name="password" type="password" placeholder="••••••••"
                 value={form.password} onChange={onChange} autoComplete="new-password" />
        </div>
        <p style={{ fontSize: 11, color: 'var(--gray-600)', margin: '4px 0 14px' }}>
          Tip: use an email containing "admin" to preview the admin dashboard.
        </p>

        <label className="auth-checkbox-row">
          <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} />
          I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.
        </label>

        <button className="btn btn-primary btn-block" type="submit">Create Account</button>
      </form>
      <SocialAuthButtons label="or sign up with" />
      <p className="auth-switch">Already using MediCare+? <Link to="/login">Sign In</Link></p>
    </AuthHeroLayout>
  );
}
