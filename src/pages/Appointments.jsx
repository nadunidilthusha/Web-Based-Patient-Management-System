import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import './pages.css';

const departments = ['General', 'Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics'];
const times = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

export default function Appointments() {
  const [dept, setDept] = useState('Cardiology');
  const [time, setTime] = useState('10:30 AM');
  const [booked, setBooked] = useState(false);

  return (
    <DashboardLayout title="Appointment Booking" subtitle="Schedule a visit with your care team in a few steps.">
      <div className="grid grid-2">
        <div className="card section-card">
          <div className="section-header"><h3>Book a new appointment</h3></div>

          <form onSubmit={(e) => { e.preventDefault(); setBooked(true); }}>
            <div className="form-row">
              <div>
                <label className="label" htmlFor="patient">Patient name</label>
                <input className="input-field" id="patient" defaultValue="Jordan Rivera" />
              </div>
              <div>
                <label className="label" htmlFor="dob">Date of birth</label>
                <input className="input-field" id="dob" type="date" defaultValue="1994-03-11" />
              </div>
            </div>

            <label className="label">Department</label>
            <div className="chip-row" style={{ marginBottom: 16 }}>
              {departments.map((d) => (
                <button type="button" key={d} className={`chip ${dept === d ? 'selected' : ''}`} onClick={() => setDept(d)}>
                  {d}
                </button>
              ))}
            </div>

            <label className="label">Available times · Jul 4</label>
            <div className="chip-row" style={{ marginBottom: 20 }}>
              {times.map((t) => (
                <button type="button" key={t} className={`chip ${time === t ? 'selected' : ''}`} onClick={() => setTime(t)}>
                  {t}
                </button>
              ))}
            </div>

            <div className="form-row">
              <div>
                <label className="label" htmlFor="reason">Reason for visit</label>
                <input className="input-field" id="reason" placeholder="e.g. Follow-up, annual checkup" />
              </div>
              <div>
                <label className="label" htmlFor="notes">Notes for the doctor</label>
                <input className="input-field" id="notes" placeholder="Optional" />
              </div>
            </div>

            <button className="btn btn-primary" type="submit">Confirm appointment</button>
            {booked && (
              <span style={{ marginLeft: 14, fontSize: 13, color: 'var(--green)', fontWeight: 600 }}>
                Booked with {dept} at {time} on Jul 4.
              </span>
            )}
          </form>
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Your appointments</h3></div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content"><strong>Cardiology · Dr. Naomi Reyes</strong><span>Jul 4, 10:30 AM · Room 214</span></div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content"><strong>Dermatology · Dr. Elias Frank</strong><span>Jul 9, 2:00 PM · Room 108</span></div>
            </div>
            <div className="timeline-item done">
              <div className="timeline-dot" />
              <div className="timeline-content"><strong>General Checkup · Dr. Priya Nair</strong><span>Jun 12 · Completed</span></div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
