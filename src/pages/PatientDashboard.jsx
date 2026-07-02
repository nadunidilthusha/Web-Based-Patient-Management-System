import PatientShell from '../components/PatientShell';
import { useAuth } from '../context/AuthContext';
import './pages.css';

const stats = [
  {
    label: 'Upcoming Appointment', value: '5 July 2026', sub: 'Dr Naveen Kumara',
    icon: 'calendar', color: 'var(--blue-600)', bg: 'var(--blue-100)', link: 'View all',
  },
  {
    label: 'Medical Records', value: '12', sub: null,
    icon: 'file', color: '#7C3AED', bg: '#F1EBFF', link: 'View all',
  },
  {
    label: 'Active Prescriptions', value: '3', sub: null,
    icon: 'pill', color: '#12B76A', bg: 'var(--green-bg)', link: 'View all',
  },
  {
    label: 'Pending Payments', value: 'Rs. 3500', sub: null,
    icon: 'card', color: '#B54708', bg: '#FFF6ED', link: 'Pay now',
  },
];

const icons = {
  calendar: <path d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" />,
  file: <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v5h5" />,
  pill: <path d="M4.9 14.1 14.1 4.9a4.5 4.5 0 1 1 6.4 6.4L11.3 20.4a4.5 4.5 0 1 1-6.4-6.3ZM9 9l6 6" />,
  card: <path d="M3 8h18M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 9h4" />,
};

function StatIcon({ name }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

const records = [
  { name: 'Blood Test', date: '20 June 2026', doctor: 'Dr.Yapa De Silva' },
  { name: 'X-Ray Chest', date: '22 June 2026', doctor: 'Dr.Shashika' },
  { name: 'ECG Report', date: '27 June 2026', doctor: 'Dr.Kamal Perera' },
];

export default function PatientDashboard() {
  const { user } = useAuth();
  const firstName = user?.name || 'Patient';

  return (
    <PatientShell title="Dashboard">
      <div style={{ marginBottom: 22 }}>
        <p style={{ fontSize: 13, color: 'var(--gray-600)', margin: 0 }}>Welcome back,</p>
        <h2 style={{ fontSize: 22, margin: '2px 0 4px' }}>{firstName}</h2>
        <p style={{ fontSize: 13.5, color: 'var(--gray-600)', margin: 0 }}>We're here to care for you.</p>
      </div>

      <div className="grid grid-stats">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-card-top">
              <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
                <StatIcon name={s.icon} />
              </div>
            </div>
            <div className="stat-label" style={{ marginBottom: 4 }}>{s.label}</div>
            <div className="stat-value" style={{ fontSize: 20 }}>{s.value}</div>
            {s.sub && <div style={{ fontSize: 12.5, color: 'var(--gray-600)' }}>{s.sub}</div>}
            <a href="#view" className="link" style={{ display: 'inline-block', marginTop: 10, fontSize: 12.5 }}>{s.link}</a>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <div className="card section-card">
          <div className="section-header"><h3>Recent Records</h3></div>
          <table className="data-table">
            <thead><tr><th>Record Name</th><th>Date</th><th>Doctor</th><th>Action</th></tr></thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.name}>
                  <td>{r.name}</td>
                  <td>{r.date}</td>
                  <td>{r.doctor}</td>
                  <td><a href="#view" className="link" style={{ fontSize: 13 }}>View</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Health Summary</h3></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>Height</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>172 cm</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>Weight</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>72 kg</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>Blood Group</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>AB+</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-600)', marginBottom: 4 }}>Allergies</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>None</div>
            </div>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
