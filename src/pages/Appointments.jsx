import { useState } from 'react';
import PatientShell from '../components/PatientShell';
import './patient.css';

const doctors = ['Dr. Sarah Smith', 'Dr. Michael Brown', 'Dr. Emily Davis', 'Dr. Nadeem Kamani'];
const departments = ['Cardiologist', 'Neurologist', 'General Physician', 'Dermatologist'];
const times = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

export default function Appointments() {
  const [doctor, setDoctor] = useState(doctors[0]);
  const [dept, setDept] = useState(departments[0]);
  const [date, setDate] = useState('2026-05-20');
  const [time, setTime] = useState(times[1]);
  const [reason, setReason] = useState('');
  const [booked, setBooked] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  const reset = () => {
    setDoctor(doctors[0]);
    setDept(departments[0]);
    setDate('2026-05-20');
    setTime(times[1]);
    setReason('');
    setBooked(false);
  };

  return (
    <PatientShell>
      <div className="pd-page-head">
        <h1>Book Appointment</h1>
        <p className="pd-breadcrumb">Dashboard &gt; Appointments &gt; Book Appointment</p>
      </div>

      <div className="pd-card pd-booking-card">
        <div className="pd-card-head">
          <h3>Booking Information</h3>
          <span className="pd-required-note">Fields with * are required</span>
        </div>

        <form onSubmit={onSubmit}>
          <div className="pd-form-row">
            <div>
              <label className="label">Select Doctor *</label>
              <select className="input-field" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                {doctors.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Department *</label>
              <select className="input-field" value={dept} onChange={(e) => setDept(e.target.value)}>
                {departments.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="pd-form-row">
            <div>
              <label className="label">Appointment Date *</label>
              <input className="input-field" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className="label">Appointment Time *</label>
              <select className="input-field" value={time} onChange={(e) => setTime(e.target.value)}>
                {times.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label className="label">Reason for visit</label>
            <textarea className="input-field" rows="3" placeholder="Please describe your symptoms or reason for visit..."
                      value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label className="label">Upload Previous Reports (Optional)</label>
            <input className="input-field" type="file" />
          </div>

          <div className="pd-booking-footer">
            <div className="pd-fee">
              <span>Consultation Fee</span>
              <strong>Rs. 4800.00</strong>
            </div>
            <div className="pd-booking-actions">
              <button type="button" className="btn btn-ghost" onClick={reset}>Cancel</button>
              <button type="submit" className="btn btn-primary">Confirm Appointment</button>
            </div>
          </div>
        </form>

        {booked && (
          <div className="pd-success">
            <strong>✓ Appointment Booked Successfully!</strong>
            <p>Appointment Number: AP10025</p>
            <p>Date: 20 May 2026 · Time: {time}</p>
            <p>Doctor: {doctor} ({dept})</p>
          </div>
        )}
      </div>
    </PatientShell>
  );
}
