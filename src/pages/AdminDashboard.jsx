import DashboardLayout from '../components/DashboardLayout';
import './pages.css';

const stats = [
  { label: 'Total patients', value: '4,286', trend: '+3.2%', dir: 'up', color: 'var(--blue-600)', bg: 'var(--blue-100)' },
  { label: 'Appointments today', value: '58', trend: '+6', dir: 'up', color: '#7C3AED', bg: '#F1EBFF' },
  { label: 'Revenue this month', value: '$182,940', trend: '+11.4%', dir: 'up', color: 'var(--green)', bg: 'var(--green-bg)' },
  { label: 'Pending approvals', value: '9', trend: 'review needed', dir: 'down', color: '#B54708', bg: '#FFF6ED' },
];

const staff = [
  { name: 'Dr. Naomi Reyes', dept: 'Cardiology', patients: 132, status: 'Active' },
  { name: 'Dr. Elias Frank', dept: 'Dermatology', patients: 98, status: 'Active' },
  { name: 'Dr. Priya Nair', dept: 'General', patients: 210, status: 'On leave' },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard" subtitle="Dashboard Overview · Clinic performance at a glance.">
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
            <h3>Department load</h3>
            <a className="link" href="#report">Full report</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { name: 'Cardiology', pct: 82 },
              { name: 'Dermatology', pct: 58 },
              { name: 'General', pct: 91 },
              { name: 'Pediatrics', pct: 44 },
            ].map((d) => (
              <div key={d.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span>{d.name}</span><span style={{ color: 'var(--gray-600)' }}>{d.pct}% capacity</span>
                </div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${d.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Care staff</h3></div>
          <table className="data-table">
            <thead><tr><th>Doctor</th><th>Dept</th><th>Patients</th><th>Status</th></tr></thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.name}>
                  <td>
                    <div className="person-cell">
                      <div className="person-avatar">{s.name.split(' ')[1][0]}</div>
                      {s.name}
                    </div>
                  </td>
                  <td>{s.dept}</td>
                  <td>{s.patients}</td>
                  <td><span className={`badge ${s.status === 'Active' ? 'badge-green' : 'badge-gray'}`}>{s.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
