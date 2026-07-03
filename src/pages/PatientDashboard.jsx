import PatientShell from '../components/PatientShell';
import { useAuth } from '../context/AuthContext';
import './patient.css';

const appointments = [
  { date: '15 May 2026', time: '10:30 AM', doctor: 'Dr. Yannick Genzago', dept: 'Cardiologist', status: 'Confirmed' },
  { date: '20 May 2026', time: '9:00 AM', doctor: 'Dr. Gareth Kutzinger', dept: 'Neurologist', status: 'Pending' },
  { date: '15 May 2026', time: '10:30 AM', doctor: 'Dr. Anna Warner', dept: 'General Physician', status: 'Confirmed' },
];

const prescriptions = [
  { medicine: 'Amoxicillin 500 mg', dosage: '1 Capsule - 3/day', doctor: 'Dr. Sarah Smith', date: '28 Jun 2026', duration: '7 Days', status: 'Active' },
  { medicine: 'Paracetamol 500 mg', dosage: '1 Tablet - 2/day', doctor: 'Dr. Michael Brown', dose: '', date: '15 Jun 2026', duration: '5 Days', status: 'Active' },
  { medicine: 'Vitamin D3 1000 IU', dosage: '1 Tablet - 1/day', doctor: 'Dr. Emily Davis', date: '10 Jun 2026', duration: '30 Days', status: 'Active' },
  { medicine: 'Metformin 500 mg', dosage: '1 Tablet - 2/day', doctor: 'Dr. Sarah Smith', date: '01 Jun 2026', duration: '30 Days', status: 'Completed' },
];

export default function PatientDashboard() {
  const { user } = useAuth();
  const firstName = user?.name || 'Jone Doe';

  return (
    <PatientShell>
      <div className="pd-hero">
        <div className="pd-hero-text">
          <span className="pd-hero-eyebrow">Upcoming Appointment</span>
          <h1>Smart Healthcare<br />Better Tomorrow</h1>
          <p>Hospital Management System for Better Care, Better Management.</p>
          <div className="pd-hero-badges">
            <span>💊</span><span>🩺</span><span>❤️</span>
          </div>
        </div>
        <div className="pd-hero-art" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EAF1FF" />
                <stop offset="100%" stopColor="#D5E4FF" />
              </linearGradient>
            </defs>
            <rect width="320" height="220" fill="url(#heroGrad)" rx="18" />
            <circle cx="230" cy="90" r="70" fill="#fff" opacity=".6" />
            <path d="M170 220 L170 150 Q170 120 200 112 L220 106 Q250 118 280 106 L300 112 Q320 120 320 150 L320 220 Z" fill="#2F6FED" opacity=".85" />
            <circle cx="235" cy="80" r="30" fill="#fff" />
            <rect x="90" y="40" width="60" height="16" rx="8" fill="#fff" />
            <rect x="60" y="70" width="40" height="16" rx="8" fill="#fff" opacity=".8" />
          </svg>
        </div>
      </div>

      <div className="pd-greeting">
        <div className="pd-greeting-avatar">{firstName.split(' ').map((p) => p[0]).slice(0, 2).join('')}</div>
        <div>
          <h2>Good Morning, {firstName}</h2>
          <p>Here's your health summary for today.</p>
        </div>
      </div>

      <div className="pd-stats">
        <div className="pd-stat-card">
          <div className="pd-stat-top"><span className="pd-stat-icon blue">📅</span></div>
          <strong className="pd-stat-value blue">5 July 2026</strong>
          <span className="pd-stat-label">Upcoming Appointment</span>
          <span className="pd-stat-sub">9:30 AM · Dr. Nadeem Kamani</span>
          <a href="#appointments" className="pd-stat-link">View All</a>
        </div>
        <div className="pd-stat-card">
          <div className="pd-stat-top"><span className="pd-stat-icon purple">💊</span></div>
          <strong className="pd-stat-value">12</strong>
          <span className="pd-stat-label">Active Prescriptions</span>
          <a href="#prescriptions" className="pd-stat-link">View All</a>
        </div>
        <div className="pd-stat-card">
          <div className="pd-stat-top"><span className="pd-stat-icon green">📄</span></div>
          <strong className="pd-stat-value">3</strong>
          <span className="pd-stat-label">Active Prescriptions</span>
          <a href="#records" className="pd-stat-link">View All</a>
        </div>
        <div className="pd-stat-card">
          <div className="pd-stat-top"><span className="pd-stat-icon amber">💳</span></div>
          <strong className="pd-stat-value">Rs. 3500</strong>
          <span className="pd-stat-label">Pending Payments</span>
          <a href="#payments" className="pd-stat-link">Pay Now</a>
        </div>
      </div>

      <div className="pd-grid-2">
        <div className="pd-card">
          <div className="pd-card-head">
            <h3>Record Name</h3>
          </div>
          <table className="pd-table">
            <thead><tr><th>Record Name</th><th>Date</th><th>Doctor</th><th>Action</th></tr></thead>
            <tbody>
              <tr><td>Blood Test</td><td>20 June 2026</td><td>Dr. Yago De Silva</td><td><a href="#view">View</a></td></tr>
              <tr><td>X-Ray Chest</td><td>22 June 2026</td><td>Dr. Sheshka</td><td><a href="#view">View</a></td></tr>
              <tr><td>ECG Report</td><td>27 June 2026</td><td>Dr. Kamal Pareva</td><td><a href="#view">View</a></td></tr>
            </tbody>
          </table>
        </div>

        <div className="pd-card">
          <div className="pd-card-head"><h3>Health Summary</h3></div>
          <div className="pd-health-grid">
            <div><span className="pd-health-icon">📏</span><strong>172 cm</strong><span>Height</span></div>
            <div><span className="pd-health-icon">⚖️</span><strong>72 kg</strong><span>Weight</span></div>
            <div><span className="pd-health-icon">🩸</span><strong>AB+</strong><span>Blood Group</span></div>
            <div><span className="pd-health-icon">⚠️</span><strong>None</strong><span>Allergies</span></div>
          </div>
        </div>
      </div>

      <div className="pd-card" style={{ marginTop: 20 }}>
        <div className="pd-card-head">
          <h3>Recent Appointments</h3>
        </div>
        <table className="pd-table">
          <thead><tr><th>Date</th><th>Time</th><th>Doctor</th><th>Department</th><th>Status</th></tr></thead>
          <tbody>
            {appointments.map((a, i) => (
              <tr key={i}>
                <td>{a.date}</td><td>{a.time}</td><td>{a.doctor}</td><td>{a.dept}</td>
                <td><span className={`pd-badge ${a.status === 'Confirmed' ? 'green' : 'amber'}`}>{a.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pd-card" style={{ margin: '20px 0' }}>
        <div className="pd-card-head">
          <h3>Recent Prescriptions</h3>
          <a href="#all" className="pd-link">View All</a>
        </div>
        <table className="pd-table">
          <thead><tr><th>Medicine</th><th>Dosage</th><th>Doctor</th><th>Date Issued</th><th>Duration</th><th>Status</th></tr></thead>
          <tbody>
            {prescriptions.map((p, i) => (
              <tr key={i}>
                <td>{p.medicine}</td><td>{p.dosage}</td><td>{p.doctor}</td><td>{p.date}</td><td>{p.duration}</td>
                <td><span className={`pd-badge ${p.status === 'Active' ? 'green' : 'gray'}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PatientShell>
  );
}
