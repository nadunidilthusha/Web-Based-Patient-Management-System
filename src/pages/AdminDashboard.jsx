import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import AdminShell from '../components/AdminShell';
import './pages.css';

const topStats = [
  { label: 'Total Patients', value: '2556', trend: '+4.2%' },
  { label: 'Total Doctors', value: '145', trend: '+1.8%' },
  { label: "Today's Appointments", value: '88', trend: '+12' },
  { label: 'Total Nurses', value: '254', trend: '+2' },
  { label: 'Revenue (Live)', value: 'Rs. 26,450', trend: '+9.1%' },
];

const midStats = [
  { label: 'Pending Payments', value: '45' },
  { label: 'Pending Lab Reports', value: '25' },
  { label: 'Total Nurses', value: '84' },
];

const recentPatients = [
  { id: '#P021', name: 'Nadeesha Silva', appointment: 'Cardiology' },
  { id: '#P022', name: 'Kasun Perera', appointment: 'Dermatology' },
  { id: '#P023', name: 'Isuri Fernando', appointment: 'General' },
  { id: '#P024', name: 'Ravindu Costa', appointment: 'Pediatrics' },
];

const todaysAppointments = [
  { time: '9:00 AM', doctor: 'Dr Naveen Kumara', patient: 'Nadeesha Silva' },
  { time: '10:30 AM', doctor: 'Dr Yapa De Silva', patient: 'Kasun Perera' },
  { time: '1:00 PM', doctor: 'Dr Shashika', patient: 'Isuri Fernando' },
  { time: '2:30 PM', doctor: 'Dr Kamal Perera', patient: 'Ravindu Costa' },
];

const recentPayments = [
  { id: '#PAY441', patient: 'Nadeesha Silva', amount: 'Rs.5,000' },
  { id: '#PAY442', patient: 'Kasun Perera', amount: 'Rs.3,200' },
  { id: '#PAY443', patient: 'Isuri Fernando', amount: 'Rs.7,800' },
  { id: '#PAY444', patient: 'Ravindu Costa', amount: 'Rs.2,150' },
];

const appointmentsOverview = [
  { day: 'Mon', value: 42 }, { day: 'Tue', value: 58 }, { day: 'Wed', value: 39 },
  { day: 'Thu', value: 71 }, { day: 'Fri', value: 88 }, { day: 'Sat', value: 54 }, { day: 'Sun', value: 30 },
];

const patientOverview = [
  { month: 'Jan', value: 180 }, { month: 'Feb', value: 220 }, { month: 'Mar', value: 260 },
  { month: 'Apr', value: 210 }, { month: 'May', value: 300 }, { month: 'Jun', value: 340 },
];

const revenueSplit = [
  { name: 'Consultations', value: 54, color: '#2F6FED' },
  { name: 'Lab Tests', value: 28, color: '#7C3AED' },
  { name: 'Pharmacy', value: 18, color: '#12B76A' },
];

export default function AdminDashboard() {
  return (
    <AdminShell title="Dashboard Overview" subtitle="Welcome back, Admin User">
      <div className="grid grid-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        {topStats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-label" style={{ marginBottom: 6 }}>{s.label}</div>
            <div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
              <span className="stat-trend up">{s.trend}</span>
              <a href="#view" className="link" style={{ fontSize: 11.5 }}>View Details</a>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-3" style={{ marginBottom: 22 }}>
        {midStats.map((s) => (
          <div className="card stat-card" key={s.label} style={{ textAlign: 'center' }}>
            <div className="stat-label" style={{ marginBottom: 6 }}>{s.label}</div>
            <div className="stat-value" style={{ fontSize: 24, color: 'var(--blue-600)' }}>{s.value}</div>
            <a href="#view" className="link" style={{ fontSize: 11.5 }}>View Details</a>
          </div>
        ))}
      </div>

      <div className="grid grid-3" style={{ marginBottom: 22 }}>
        <div className="card section-card">
          <div className="section-header"><h3>Recent Patients</h3></div>
          <table className="data-table">
            <thead><tr><th>ID</th><th>Name</th><th>Appointment</th></tr></thead>
            <tbody>
              {recentPatients.map((p) => (
                <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{p.appointment}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Today's Appointments</h3></div>
          <table className="data-table">
            <thead><tr><th>Time</th><th>Doctor</th><th>Patient</th></tr></thead>
            <tbody>
              {todaysAppointments.map((a) => (
                <tr key={a.time}><td>{a.time}</td><td>{a.doctor}</td><td>{a.patient}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Recent Payments</h3></div>
          <table className="data-table">
            <thead><tr><th>ID</th><th>Patient</th><th>Amount</th></tr></thead>
            <tbody>
              {recentPayments.map((p) => (
                <tr key={p.id}><td>{p.id}</td><td>{p.patient}</td><td>{p.amount}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-3">
        <div className="card section-card">
          <div className="section-header"><h3>Appointments Overview</h3></div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={appointmentsOverview}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF1F6" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#7C3AED" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Patient Overview</h3></div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={patientOverview}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF1F6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="value" fill="#A9C3FF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card section-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="section-header" style={{ width: '100%' }}><h3>Revenue Split</h3></div>
          <div style={{ position: 'relative', width: '100%', height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={revenueSplit} dataKey="value" innerRadius={45} outerRadius={68} paddingAngle={2}>
                  {revenueSplit.map((r) => <Cell key={r.name} fill={r.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column',
            }}>
              <strong style={{ fontSize: 18 }}>154.02</strong>
              <span style={{ fontSize: 10.5, color: 'var(--gray-600)' }}>Rs. thousand</span>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
