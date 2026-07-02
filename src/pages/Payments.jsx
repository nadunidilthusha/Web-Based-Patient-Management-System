import { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import './pages.css';

const history = [
  { desc: 'Cardiology consultation', date: 'Jun 12, 2026', amount: '$180.00', status: 'Paid', tone: 'green' },
  { desc: 'Lipid panel lab work', date: 'May 30, 2026', amount: '$95.00', status: 'Paid', tone: 'green' },
  { desc: 'Chest X-ray imaging', date: 'Apr 18, 2026', amount: '$220.00', status: 'Pending', tone: 'amber' },
  { desc: 'Annual physical', date: 'Feb 2, 2026', amount: '$140.00', status: 'Paid', tone: 'green' },
];

export default function Payments() {
  const [paid, setPaid] = useState(false);

  return (
    <DashboardLayout title="Payments" subtitle="Review your balance and make a secure payment.">
      <div className="grid grid-2">
        <div className="card section-card">
          <div className="section-header"><h3>Make a payment</h3></div>
          <form onSubmit={(e) => { e.preventDefault(); setPaid(true); }}>
            <div className="form-row">
              <div>
                <label className="label" htmlFor="amount">Amount</label>
                <input className="input-field" id="amount" defaultValue="$220.00" />
              </div>
              <div>
                <label className="label" htmlFor="card">Card number</label>
                <input className="input-field" id="card" placeholder="4242 4242 4242 4242" />
              </div>
            </div>
            <div className="form-row">
              <div>
                <label className="label" htmlFor="exp">Expiry</label>
                <input className="input-field" id="exp" placeholder="MM / YY" />
              </div>
              <div>
                <label className="label" htmlFor="cvc">CVC</label>
                <input className="input-field" id="cvc" placeholder="123" />
              </div>
            </div>
            <button className="btn btn-primary btn-block" type="submit">Pay $220.00</button>
          </form>

          {paid && (
            <div style={{
              marginTop: 18, padding: '16px 18px', borderRadius: 12,
              background: 'var(--green-bg)', color: '#067647', fontSize: 13.5, fontWeight: 600,
            }}>
              Payment successful — a receipt has been sent to your email.
            </div>
          )}
        </div>

        <div className="card section-card">
          <div className="section-header"><h3>Payment history</h3></div>
          <table className="data-table">
            <thead><tr><th>Description</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.desc}>
                  <td>{h.desc}</td>
                  <td>{h.date}</td>
                  <td>{h.amount}</td>
                  <td><span className={`badge badge-${h.tone}`}>{h.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
