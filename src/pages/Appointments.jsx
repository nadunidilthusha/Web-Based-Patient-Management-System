import { useState } from 'react';
import PatientShell from '../components/PatientShell';
import './pages.css';

const doctors = ['Dr Naveen Kumara (Cardiologist)', 'Dr Yapa De Silva (Dermatologist)', 'Dr Shashika (Pediatrician)', 'Dr Kamal Perera (Orthopedic)'];
const departments = ['Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'General'];
const times = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

function makeAppointmentNumber() {
  return 'AP' + Math.floor(1000 + Math.random() * 9000);
}

export default function Appointments() {
  const [doctor, setDoctor] = useState(doctors[0]);
  const [dept, setDept] = useState(departments[0]);
  const [date, setDate] = useState('2026-07-12');
  const [time, setTime] = useState(times[1]);
  const [reason, setReason] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    setConfirmation({
      number: makeAppointmentNumber(),
      date,
      time,
      doctor,
    });
  };

  const onReset = () => {
    setDoctor(doctors[0]);
    setDept(departments[0]);
    setTime(times[1]);
    setReason('');
    setConfirmation(null);
  };

  return (
    <PatientShell title="Book Appointment" breadcrumb="Dashboard  ›  Appointments  ›  Book Appointments">
      <div className="card section-card" style={{ maxWidth: 900 }}>
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <div>
              <label className="label" htmlFor="doctor">Select Doctor *</label>
              <select className="input-field" id="doctor" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                {doctors.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="dept">Department *</label>
              <select className="input-field" id="dept" value={dept} onChange={(e) => setDept(e.target.value)}>
                {departments.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div>
              <label className="label" htmlFor="date">Appointment Date *</label>
              <input className="input-field" id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="time">Appointment Time *</label>
              <select className="input-field" id="time" value={time} onChange={(e) => setTime(e.target.value)}>
                {times.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 22 }}>
            <label className="label" htmlFor="reason">Reason for Visit *</label>
            <textarea
              className="input-field" id="reason" rows={4} placeholder="Reason"
              value={reason} onChange={(e) => setReason(e.target.value)}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-ghost" type="button" onClick={onReset}>Reset</button>
            <button className="btn btn-primary" type="submit">Book Appointment</button>
          </div>
        </form>

        {confirmation && (
          <div className="booking-toast">
            <div className="booking-toast-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <strong>Appointment Booked Successfully!</strong>
              <p>Appointment Number: {confirmation.number}</p>
              <p>Date: {confirmation.date} · {confirmation.time}</p>
              <p>Doctor: {confirmation.doctor}</p>
            </div>
            <button className="booking-toast-close" onClick={() => setConfirmation(null)} aria-label="Dismiss">×</button>
          </div>
        )}
      </div>
    </PatientShell>
  );
}
