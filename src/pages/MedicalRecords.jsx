import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import PatientShell from '../components/PatientShell';
import './pages.css';

const tabs = ['Overview', 'Diagnosis', 'Prescription', 'Lab Results', 'Doctor Notes'];

const tabContent = {
  Overview: [
    { label: 'Visit Reason', value: 'Chest pain and discomfort' },
    { label: 'Doctor', value: 'Dr.Yapa Perera (Cardiologist)' },
    { label: 'Visit Date & Time', value: '27 June 2026, 10:30 AM' },
    { label: 'Vitals', value: 'BP: 130/80 mmHg   Pulse:72 bpm   Temp: 98.6°F   Sp02: 98%' },
    { label: 'Medical History', value: 'No significant medical history' },
    { label: 'Allergies', value: 'None' },
  ],
  Diagnosis: [
    { label: 'Primary Diagnosis', value: 'Stable angina pectoris' },
    { label: 'Secondary Diagnosis', value: 'Mild hypertension' },
    { label: 'Notes', value: 'Symptoms consistent with reduced coronary flow; recommend stress test.' },
  ],
  Prescription: [
    { label: 'Atorvastatin', value: '20mg · once daily · 30 days' },
    { label: 'Aspirin', value: '75mg · once daily · 30 days' },
    { label: 'Metoprolol', value: '25mg · twice daily · 14 days' },
  ],
  'Lab Results': [
    { label: 'Cholesterol (LDL)', value: '138 mg/dL' },
    { label: 'Cholesterol (HDL)', value: '46 mg/dL' },
    { label: 'Troponin', value: 'Negative' },
    { label: 'ECG', value: 'Normal sinus rhythm' },
  ],
  'Doctor Notes': [
    { label: 'Follow-up', value: 'Review in 2 weeks with stress test results.' },
    { label: 'Lifestyle', value: 'Reduce sodium intake, moderate daily exercise recommended.' },
  ],
};

export default function MedicalRecords() {
  const { user } = useAuth();
  const [tab, setTab] = useState('Overview');

  return (
    <PatientShell title="Medical Record Details" breadcrumb="Dashboard  ›  Medical Records  ›  Record Details">
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 18 }}>
        <button className="btn btn-primary" type="button">Download PDF</button>
        <button className="btn btn-ghost" type="button">Print</button>
      </div>

      <div className="card section-card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <div className="person-avatar" style={{ width: 56, height: 56, fontSize: 18 }}>
            {(user?.name || 'CN').split(' ').map((p) => p[0]).slice(0, 2).join('')}
          </div>
          <div style={{ flex: '1 1 160px' }}>
            <strong style={{ fontSize: 15 }}>{user?.name || 'Chamindu Nimesh'}</strong>
            <div style={{ fontSize: 12.5, color: 'var(--gray-600)' }}>Male, 24 y/o</div>
          </div>
          <div style={{ flex: '1 1 100px' }}>
            <div style={{ fontSize: 11.5, color: 'var(--gray-600)' }}>Blood Group</div>
            <strong style={{ fontSize: 14 }}>AB+</strong>
          </div>
          <div style={{ flex: '1 1 140px' }}>
            <div style={{ fontSize: 11.5, color: 'var(--gray-600)' }}>Phone</div>
            <strong style={{ fontSize: 14 }}>+94 763 456 789</strong>
          </div>
          <div style={{ flex: '1 1 140px' }}>
            <div style={{ fontSize: 11.5, color: 'var(--gray-600)' }}>Date of Record</div>
            <strong style={{ fontSize: 14 }}>27 June 2026</strong>
          </div>
        </div>
      </div>

      <div className="card section-card">
        <div className="record-tabs">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              className={'record-tab' + (tab === t ? ' active' : '')}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="record-tab-body">
          {tabContent[tab].map((row) => (
            <div className="record-row" key={row.label}>
              <span className="record-row-label">{row.label}</span>
              <span className="record-row-value">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </PatientShell>
  );
}
