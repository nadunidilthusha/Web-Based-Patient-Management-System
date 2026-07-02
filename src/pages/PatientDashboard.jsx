import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import './pages.css';

const stats = [
  { label: 'Upcoming appointments', value: '3', trend: '+1 this week', dir: 'up', color: 'var(--blue-600)', bg: 'var(--blue-100)' },
  { label: 'Active prescriptions', value: '5', trend: 'stable', dir: 'up', color: '#7C3AED', bg: '#F1EBFF' },
  { label: 'Unread results', value: '2', trend: 'new', dir: 'up', color: '#B54708', bg: '#FFF6ED' },
  { label: 'Balance due', value: '$86,400', trend: 'due Jul 15', dir: 'down', color: 'var(--red)', bg: '#FEF3F2' },
];

const visits = [
  { doctor: 'Dr. Naomi Reyes', dept: 'Cardiology', date: 'Jul 4, 10:30 AM', status: 'Confirmed', tone: 'green' },
  { doctor: 'Dr. Elias Frank', dept: 'Dermatology', date: 'Jul 9, 2:00 PM', status: 'Pending', tone: 'amber' },
  { doctor: 'Dr. Priya Nair', dept: 'General Checkup', date: 'Jul 18, 9:00 AM', status: 'Confirmed', tone: 'green' },
];

export default function PatientDashboard() {
  const { user } = useAuth();
  const firstName = (user?.name || 'there').split(' ')[0];

  return (
    <DashboardLayout title="Patient Dashboard" subtitle={`Welcome back, ${firstName}. Here's your care at a glance.`}>
      <div className="grid grid-stats">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-card-top">
              <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 6v12M6 12h12" strokeLinecap="round" />
                </svg>
              </div>
              <span className={`stat-trend ${s.dir}`}>{s.trend}</span>
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <div className="card section-card">
          <div className="section-header">
            <h3>Upcoming visits</h3>
            <a className="link" href="#appointments">View all</a>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>Doctor</th><th>Department</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {visits.map((v) => (
                <tr key={v.doctor}>
                  <td>
                    <div className="person-cell">
                      <div className="person-avatar">{v.doctor.split(' ')[1][0]}</div>
                      {v.doctor}
                    </div>
                  </td>
                  <td>{v.dept}</td>
                  <td>{v.date}</td>
                  <td><span className={`badge badge-${v.tone}`}>{v.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Care timeline</h3></div>
          <div className="timeline">
            <div className="timeline-item done">
              <div className="timeline-dot" />
              <div className="timeline-content"><strong>Blood panel reviewed</strong><span>Jun 28 · Dr. Naomi Reyes</span></div>
            </div>
            <div className="timeline-item done">
              <div className="timeline-dot" />
              <div className="timeline-content"><strong>Prescription renewed</strong><span>Jun 21 · Pharmacy sync</span></div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content"><strong>Cardiology follow-up</strong><span>Jul 4 · Awaiting visit</span></div>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--gray-600)', marginBottom: 6 }}>
              <span>Annual wellness goal</span><span>72%</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: '72%' }} /></div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
