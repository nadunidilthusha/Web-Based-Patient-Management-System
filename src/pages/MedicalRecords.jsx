import { useState } from 'react';
import AppShell from '../components/AppShell';
import './patient.css';
import './records.css';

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

const labReportsShort = [
  { name: 'CBT Test', date: '01 May 2026' },
  { name: 'Lipid Profile', date: '24 Apr 2026' },
  { name: 'Blood Sugar', date: '16 Apr 2026' },
];

const visits = [
  { date: '01 May 2026', type: 'In-person', doctor: 'Dr. Sarah Smith', dept: 'Cardiology', reason: 'Chest pain and discomfort', outcome: 'Follow-up scheduled', status: 'Completed' },
  { date: '15 Apr 2026', type: 'In-person', doctor: 'Dr. Emily Davis', dept: 'General Physician', reason: 'Routine checkup', outcome: 'No concerns', status: 'Completed' },
  { date: '02 Apr 2026', type: 'Video call', doctor: 'Dr. Michael Brown', dept: 'Endocrinology', reason: 'Diabetes review', outcome: 'Medication adjusted', status: 'Completed' },
  { date: '20 May 2026', type: 'In-person', doctor: 'Dr. Sarah Smith', dept: 'Cardiology', reason: 'Follow-up · ECG review', outcome: '—', status: 'Upcoming' },
];

const labReportsFull = [
  { name: 'Complete Blood Count (CBC)', date: '01 May 2026', doctor: 'Dr. Sarah Smith', result: 'Normal', status: 'green' },
  { name: 'Lipid Profile', date: '24 Apr 2026', doctor: 'Dr. Sarah Smith', result: 'Borderline high LDL', status: 'amber' },
  { name: 'Fasting Blood Sugar', date: '16 Apr 2026', doctor: 'Dr. Michael Brown', result: '96 mg/dL — Normal', status: 'green' },
  { name: 'Chest X-Ray', date: '10 Apr 2026', doctor: 'Dr. Emily Davis', result: 'Clear', status: 'green' },
  { name: 'ECG', date: '01 May 2026', doctor: 'Dr. Sarah Smith', result: 'Minor irregularity — review', status: 'red' },
];

const prescriptionsFull = [
  { medicine: 'Atorvastatin 10mg', dosage: '1 tablet · nightly', doctor: 'Dr. Sarah Smith', issued: '10 Apr 2026', duration: '15 Days', status: 'Active' },
  { medicine: 'Metformin 500mg', dosage: '1 tablet · 2/day', doctor: 'Dr. Michael Brown', issued: '02 Apr 2026', duration: '30 Days', status: 'Active' },
  { medicine: 'Aspirin 75mg', dosage: '1 tablet · daily', doctor: 'Dr. Sarah Smith', issued: '01 May 2026', duration: '60 Days', status: 'Active' },
  { medicine: 'Amoxicillin 500mg', dosage: '1 capsule · 3/day', doctor: 'Dr. Emily Davis', issued: '12 Mar 2026', duration: '7 Days', status: 'Completed' },
];

const documents = [
  { name: 'ECG Report — May 2026.pdf', type: 'PDF', size: '1.2 MB', date: '01 May 2026' },
  { name: 'Lipid Profile Results.pdf', type: 'PDF', size: '640 KB', date: '24 Apr 2026' },
  { name: 'Chest X-Ray.jpg', type: 'Image', size: '3.4 MB', date: '10 Apr 2026' },
  { name: 'Insurance Card — Front & Back.pdf', type: 'PDF', size: '890 KB', date: '02 Jan 2026' },
  { name: 'Discharge Summary — General Ward.pdf', type: 'PDF', size: '512 KB', date: '18 Dec 2025' },
];

const fileIcon = (type) => (type === 'Image' ? '🖼️' : '📄');

export default function MedicalRecords() {
  const [tab, setTab] = useState('Overview');

  return (
    <AppShell>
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

        {tab === 'Overview' && (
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
                <div className="pd-card-head"><h4>Current Medicine</h4><a href="#all" className="pd-link" onClick={() => setTab('Prescriptions')}>View All</a></div>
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
                  {labReportsShort.map((r) => (
                    <li key={r.name}>
                      <div><strong>{r.name}</strong><span>{r.date}</span></div>
                      <a href="#view">View</a>
                    </li>
                  ))}
                </ul>
                <a href="#all" className="pd-link" onClick={() => setTab('Lab Reports')}>View All Reports</a>
              </div>
            </div>
          </div>
        )}

        {tab === 'Visits' && (
          <div className="pd-card mr-inner-card">
            <div className="pd-card-head"><h4>Visit History</h4><span className="mr-tab-count">{visits.length} visits</span></div>
            <div className="mr-visit-list">
              {visits.map((v, i) => (
                <div className="mr-visit-item" key={i}>
                  <div className="mr-visit-date">
                    <strong>{v.date}</strong>
                    <span>{v.type}</span>
                  </div>
                  <div className="mr-visit-body">
                    <div className="mr-visit-top">
                      <strong>{v.doctor}</strong>
                      <span className="mr-visit-dept">{v.dept}</span>
                      <span className={`pd-badge ${v.status === 'Completed' ? 'green' : 'blue'}`}>{v.status}</span>
                    </div>
                    <p className="mr-visit-reason">{v.reason}</p>
                    <span className="mr-visit-outcome">Outcome: {v.outcome}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'Lab Reports' && (
          <div className="pd-card mr-inner-card">
            <div className="pd-card-head"><h4>All Lab Reports</h4><span className="mr-tab-count">{labReportsFull.length} reports</span></div>
            <table className="pd-table">
              <thead><tr><th>Test</th><th>Date</th><th>Ordered By</th><th>Result</th><th></th></tr></thead>
              <tbody>
                {labReportsFull.map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}</td><td>{r.date}</td><td>{r.doctor}</td>
                    <td><span className={`pd-badge ${r.status}`}>{r.result}</span></td>
                    <td><a href="#view">View</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'Prescriptions' && (
          <div className="pd-card mr-inner-card">
            <div className="pd-card-head"><h4>All Prescriptions</h4><span className="mr-tab-count">{prescriptionsFull.length} prescriptions</span></div>
            <table className="pd-table">
              <thead><tr><th>Medicine</th><th>Dosage</th><th>Prescribed By</th><th>Issued</th><th>Duration</th><th>Status</th></tr></thead>
              <tbody>
                {prescriptionsFull.map((p, i) => (
                  <tr key={i}>
                    <td>{p.medicine}</td><td>{p.dosage}</td><td>{p.doctor}</td><td>{p.issued}</td><td>{p.duration}</td>
                    <td><span className={`pd-badge ${p.status === 'Active' ? 'green' : 'gray'}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'Documents' && (
          <div className="pd-card mr-inner-card">
            <div className="pd-card-head"><h4>Documents</h4><button className="btn btn-ghost" type="button">Upload document</button></div>
            <div className="mr-doc-list">
              {documents.map((d) => (
                <div className="mr-doc-item" key={d.name}>
                  <span className="mr-doc-icon">{fileIcon(d.type)}</span>
                  <div className="mr-doc-meta">
                    <strong>{d.name}</strong>
                    <span>{d.type} · {d.size} · Uploaded {d.date}</span>
                  </div>
                  <a href="#download" className="pd-link">Download</a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
