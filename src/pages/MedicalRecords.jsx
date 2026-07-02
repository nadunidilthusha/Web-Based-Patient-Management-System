import DashboardLayout from '../components/DashboardLayout';
import './pages.css';

const vitals = [
  { label: 'Blood pressure', value: '118/76 mmHg', tone: 'green' },
  { label: 'Heart rate', value: '72 bpm', tone: 'green' },
  { label: 'Cholesterol', value: '198 mg/dL', tone: 'amber' },
  { label: 'Blood sugar', value: '96 mg/dL', tone: 'green' },
];

const records = [
  { name: 'Annual physical summary', date: 'Jun 12, 2026', doctor: 'Dr. Priya Nair', type: 'Checkup' },
  { name: 'Lipid panel results', date: 'May 30, 2026', doctor: 'Dr. Naomi Reyes', type: 'Lab' },
  { name: 'Chest X-ray report', date: 'Apr 18, 2026', doctor: 'Dr. Elias Frank', type: 'Imaging' },
  { name: 'Allergy assessment', date: 'Feb 2, 2026', doctor: 'Dr. Priya Nair', type: 'Checkup' },
];

export default function MedicalRecords() {
  return (
    <DashboardLayout title="Medical Records" subtitle="Your visit history, lab results, and vitals in one place.">
      <div className="grid grid-2">
        <div className="card section-card">
          <div className="section-header"><h3>Record Details</h3></div>
          <table className="data-table">
            <thead><tr><th>Record</th><th>Doctor</th><th>Date</th><th>Type</th></tr></thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.name}>
                  <td>{r.name}</td>
                  <td>{r.doctor}</td>
                  <td>{r.date}</td>
                  <td><span className="badge badge-blue">{r.type}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Latest vitals</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {vitals.map((v) => (
              <div key={v.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13.5, color: 'var(--gray-600)' }}>{v.label}</span>
                <span className={`badge badge-${v.tone}`}>{v.value}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 22, borderTop: '1px solid #F0F1F5', paddingTop: 16 }}>
            <h4 style={{ fontSize: 13.5, marginBottom: 10 }}>Care team notes</h4>
            <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.6, margin: 0 }}>
              Cholesterol trending slightly above target range; a follow-up lipid panel is scheduled
              alongside the Jul 4 cardiology visit.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
