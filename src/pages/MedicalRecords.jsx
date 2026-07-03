import { useState } from 'react';
import PatientShell from '../components/PatientShell';
import './patient.css';

const tabs = ['Overview', 'Visits', 'Lab Reports', 'Prescriptions', 'Documents'];

const history = [
  { date: '01 May 2026', title: 'Consultation', sub: 'Dr. Sarah Smith · Cardiology', detail: 'Chest Pain and discomfort' },
  { date: '24 Apr 2026', title: 'Lab Test', sub: 'Blood Test - CBC', detail: 'Normal' },
  { date: '15 Apr 2026', title: 'Consultation', sub: 'Dr. Emily Davis · General Physician', detail: 'Routine checkup' },
  { date: '10 Apr 2026', title: 'Prescription', sub: 'Atorvastatin 10mg', detail: 'once daily at night' },
];

const medicine = [
  { name: 'Atorvastatin', dosage: '10mg once daily', duration: '15 Days', status: 'Confirmed' },
  { name: 'Metformin', dosage: '500mg once/day', duration: '30 Days', status: 'Pending' },
  { name: 'Aspirin', dosage: '75mg once daily', duration: '60 Days', status: 'Confirmed' },
];

const labReports = [
  { name: 'CBT Test', date: '01 May 2026' },
  { name: 'Lipid Profile', date: '24 Apr 2026' },
  { name: 'Blood Sugar', date: '16 Apr 2026' },
];

export default function MedicalRecords() {
  const [tab, setTab] = useState('Overview');

  return (
    <PatientShell>
      <div className="pd-page-head">
        <h1>Medical Record Details...</h1>
        <p className="pd-breadcrumb">Dashboard &gt; Medical Records &gt; Record Details</p>
      </div>

      <div className="pd-card">
        <div className="mr-header">
          <div className="mr-patient">
            <div className="pd-greeting-avatar">JD</div>
            <div>
              <strong>Jone Doe</strong>
              <span>Male, 35 Years</span>
              <span>Blood Group: O+</span>
            </div>
          </div>
          <div className="mr-contact">
            <span>Phone: 076123456</span>
            <span>Allergies: Penicillin</span>
            <span>Email: jonedoe@gmail.com</span>
            <span>Emergency Contact: +076123456</span>
          </div>
        </div>

        <div className="mr-tabs">
          {tabs.map((t) => (
            <button key={t} className={`mr-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        <div className="mr-grid">
          <div className="pd-card mr-inner-card">
            <h4>Medical History</h4>
            <div className="mr-timeline">
              {history.map((h, i) => (
                <div className="mr-timeline-item" key={i}>
                  <div className="mr-timeline-dot" />
                  <div className="mr-timeline-content">
                    <span className="mr-timeline-date">{h.date}</span>
                    <strong>{h.title}</strong>
                    <span>{h.sub}</span>
                    <span className="mr-timeline-detail">{h.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="pd-card mr-inner-card" style={{ marginBottom: 16 }}>
              <div className="pd-card-head"><h4>Current Medicine</h4><a href="#all" className="pd-link">View All</a></div>
              <table className="pd-table">
                <thead><tr><th>Medicine</th><th>Dosage</th><th>Duration</th><th>Status</th></tr></thead>
                <tbody>
                  {medicine.map((m) => (
                    <tr key={m.name}>
                      <td>{m.name}</td><td>{m.dosage}</td><td>{m.duration}</td>
                      <td><span className={`pd-badge ${m.status === 'Confirmed' ? 'green' : 'amber'}`}>{m.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pd-card mr-inner-card">
              <h4>Test Lab Reports</h4>
              <ul className="mr-lab-list">
                {labReports.map((r) => (
                  <li key={r.name}>
                    <div><strong>{r.name}</strong><span>{r.date}</span></div>
                    <a href="#view">View</a>
                  </li>
                ))}
              </ul>
              <a href="#all" className="pd-link">View All Reports</a>
            </div>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
