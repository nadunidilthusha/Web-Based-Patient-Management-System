import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import AdminShell from '../components/AdminShell';
import { useAuth } from '../context/AuthContext';
import './patient.css';
import './admin.css';

const appointmentTrend = [
  { day: '1 May', completed: 120, pending: 80, cancelled: 30 },
  { day: '2 May', completed: 180, pending: 60, cancelled: 20 },
  { day: '3 May', completed: 90, pending: 130, cancelled: 40 },
  { day: '4 May', completed: 220, pending: 70, cancelled: 25 },
  { day: '5 May', completed: 140, pending: 150, cancelled: 35 },
  { day: '6 May', completed: 260, pending: 60, cancelled: 15 },
  { day: '7 May', completed: 170, pending: 190, cancelled: 45 },
  { day: '8 May', completed: 240, pending: 90, cancelled: 20 },
  { day: '9 May', completed: 150, pending: 110, cancelled: 30 },
  { day: '10 May', completed: 200, pending: 70, cancelled: 18 },
];

const revenue = [
  { month: 'Jan', value: 78 }, { month: 'Feb', value: 92 }, { month: 'Mar', value: 70 },
  { month: 'Apr', value: 96 }, { month: 'May', value: 40 }, { month: 'Jun', value: 32 }, { month: 'Jul', value: 22 },
];

const recentAppointments = [
  { patient: 'Jone Doe', time: '10:30 AM', doctor: 'Dr. Sameth Gamage · Cardiologist', status: 'Confirmed' },
  { patient: 'Shanel Medhora', time: '11:00 AM', doctor: 'Dr. Sugeeth Kulathunga · Neurologist', status: 'Pending' },
  { patient: 'Sathon Ariel', time: '10:30 AM', doctor: 'Dr. Anne Mary · General Physician', status: 'Confirmed' },
];

const recentRegistrations = [
  { patient: 'Siphla William', date: '24 Jun 2026' },
  { patient: 'James Andrew', date: '15 Jun 2026' },
  { patient: 'Olivia Viona', date: '15 Jun 2026' },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <AdminShell>
      <div className="ad-hero">
        <div className="ad-hero-text">
          <p>Hospital Management System for Better Care, Better Management.</p>
          <div className="ad-hero-features">
            <div><span>🏥</span>Patient Management</div>
            <div><span>📅</span>Appointment Booking</div>
            <div><span>📁</span>Medical Records</div>
            <div><span>🧾</span>Billing & Reports</div>
            <div><span>🔒</span>Secure & Reliable</div>
          </div>
          <div className="ad-hero-cta">
            <div className="ad-hero-cta-icon">🩺</div>
            <div className="ad-hero-cta-text">
              <strong>Book Appointment Online</strong>
              <span>Quick, Easy, Hassle-free</span>
            </div>
            <button className="btn btn-primary">Book Now →</button>
          </div>
        </div>
        <div className="ad-hero-art" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="adHeroGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DCE9FF" />
                <stop offset="100%" stopColor="#B9D2FF" />
              </linearGradient>
            </defs>
            <rect width="320" height="220" fill="url(#adHeroGrad)" />
            <circle cx="230" cy="70" r="60" fill="#fff" opacity=".55" />
            <path d="M170 220 L170 140 Q170 110 205 102 L225 96 Q255 108 285 96 L305 102 Q320 110 320 140 L320 220 Z" fill="#0B1F3F" opacity=".9" />
            <circle cx="235" cy="70" r="26" fill="#fff" />
            <rect x="255" y="120" width="46" height="80" rx="8" fill="#fff" opacity=".9" />
          </svg>
        </div>
      </div>

      <div className="pd-page-head" style={{ marginTop: 22 }}>
        <h1>Dashboard Overview</h1>
        <p className="pd-breadcrumb">Welcome back, {user?.name || 'Admin User'}.....</p>
      </div>

      <div className="ad-stats">
        <div className="pd-stat-card">
          <span className="pd-stat-label">Total Patient</span>
          <div className="ad-stat-row">
            <strong className="ad-stat-value">25,420</strong>
            <span className="ad-stat-icon blue">👤</span>
          </div>
          <span className="pd-badge green">+12.5% from last month</span>
        </div>
        <div className="pd-stat-card">
          <span className="pd-stat-label">Doctors</span>
          <div className="ad-stat-row">
            <strong className="ad-stat-value">148</strong>
            <span className="ad-stat-icon green">➕</span>
          </div>
          <span className="pd-badge green">+5.3% from last month</span>
        </div>
        <div className="pd-stat-card">
          <span className="pd-stat-label">Appointments Today</span>
          <div className="ad-stat-row">
            <strong className="ad-stat-value">280</strong>
            <span className="ad-stat-icon amber">📋</span>
          </div>
          <span className="pd-badge green">+9.3% from last month</span>
        </div>
        <div className="pd-stat-card">
          <span className="pd-stat-label">Total Revenue</span>
          <div className="ad-stat-row">
            <strong className="ad-stat-value">$250,000</strong>
            <span className="ad-stat-icon gold">📈</span>
          </div>
          <span className="pd-badge green">+19.5% from last month</span>
        </div>
      </div>

      <div className="pd-grid-2" style={{ marginTop: 20 }}>
        <div className="pd-card">
          <div className="pd-card-head"><h3>Appointments Overviews</h3></div>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={appointmentTrend}>
              <CartesianGrid stroke="#F0F1F5" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10.5, fill: '#98A2B3' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10.5, fill: '#98A2B3' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#2F6FED" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="pending" stroke="#F79009" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="cancelled" stroke="#F04438" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="ad-legend">
            <span><i style={{ background: '#2F6FED' }} />Completed</span>
            <span><i style={{ background: '#F79009' }} />Pending</span>
            <span><i style={{ background: '#F04438' }} />Cancelled</span>
          </div>
        </div>

        <div className="pd-card">
          <div className="pd-card-head"><h3>Revenue Overviews</h3></div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={revenue}>
              <CartesianGrid stroke="#F0F1F5" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10.5, fill: '#98A2B3' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10.5, fill: '#98A2B3' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#7FE0B8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="ad-legend"><span><i style={{ background: '#7FE0B8' }} />2026</span></div>
        </div>
      </div>

      <div className="pd-grid-2" style={{ marginTop: 20, marginBottom: 20 }}>
        <div className="pd-card">
          <div className="pd-card-head"><h3>Recent Appointments</h3><a href="#all" className="pd-link">View All</a></div>
          <table className="pd-table">
            <thead><tr><th>Patient</th><th>Time</th><th>Doctor</th><th>Status</th></tr></thead>
            <tbody>
              {recentAppointments.map((a) => (
                <tr key={a.patient}>
                  <td>{a.patient}</td><td>{a.time}</td><td>{a.doctor}</td>
                  <td><span className={`pd-badge ${a.status === 'Confirmed' ? 'green' : 'amber'}`}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pd-card">
          <div className="pd-card-head"><h3>Recent Registration</h3><a href="#all" className="pd-link">View All</a></div>
          <table className="pd-table">
            <thead><tr><th>Patient</th><th>Date</th></tr></thead>
            <tbody>
              {recentRegistrations.map((r) => (
                <tr key={r.patient}><td>{r.patient}</td><td>{r.date}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
