import { useState } from 'react';
import PatientShell from '../components/PatientShell';
import './patient.css';

const methods = [
  { id: 'card', label: 'Visa / Master Card' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'bank', label: 'Bank Transfer' },
  { id: 'insurance', label: 'Insurance' },
];

const history = [
  { id: 'INV20050238', date: '01 May 2026', amount: 'Rs. 2500.00', status: 'Paid', receipt: 'Oct 24, 2023' },
  { id: 'INV20050048', date: '15 Apr 2026', amount: 'Rs. 5800.00', status: 'Paid', receipt: 'Oct 22, 2023' },
  { id: 'INV20050038', date: '01 Apr 2026', amount: 'Rs. 4600.00', status: 'Paid', receipt: 'Oct 21, 2023' },
  { id: 'INV20050033', date: '27 Feb 2026', amount: 'Rs. 10000.00', status: 'Paid', receipt: 'Oct 18, 2023' },
];

export default function Payments() {
  const [method, setMethod] = useState('card');
  const [paying, setPaying] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setPaying(true);
  };

  return (
    <PatientShell>
      <div className="pd-page-head">
        <h1>Online Payment</h1>
        <p className="pd-breadcrumb">Dashboard &gt; Payment &gt; Online Payment</p>
      </div>

      <div className="pay-grid">
        <div className="pd-card">
          <div className="pd-card-head"><h3>Invoice Summary</h3></div>
          <div className="pay-invoice-row"><span>Invoice ID</span><strong>INV20050078</strong></div>
          <div className="pay-invoice-row"><span>Invoice Date</span><strong>07 May 2026</strong></div>
          <div className="pay-invoice-divider" />
          <div className="pay-invoice-row"><span>Consultation Fee</span><strong>Rs. 2500</strong></div>
          <div className="pay-invoice-row"><span>Laboratory Charges</span><strong>Rs. 1000</strong></div>
          <div className="pay-invoice-row"><span>Medicine Charges</span><strong>Rs. 2500</strong></div>
          <div className="pay-invoice-row"><span>Tax (5%)</span><strong>Rs. 1800</strong></div>
          <div className="pay-invoice-divider" />
          <div className="pay-invoice-row pay-total"><span>Total Amount</span><strong>Rs. 7800</strong></div>
        </div>

        <div className="pd-card">
          <div className="pd-card-head"><h3>Select Payment Method</h3></div>
          <div className="pay-methods">
            {methods.map((m) => (
              <button key={m.id} type="button" className={`pay-method ${method === m.id ? 'selected' : ''}`} onClick={() => setMethod(m.id)}>
                <span className="pay-method-icon">
                  {m.id === 'card' && '💳'}
                  {m.id === 'paypal' && '🅿️'}
                  {m.id === 'bank' && '🏦'}
                  {m.id === 'insurance' && '🛡️'}
                </span>
                {m.label}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit}>
            <div style={{ marginBottom: 14 }}>
              <label className="label">Card Number</label>
              <input className="input-field" placeholder="1234 5678 9012 3456" />
            </div>
            <div className="pd-form-row">
              <div>
                <label className="label">Expiry Date</label>
                <input className="input-field" placeholder="MM/YY" />
              </div>
              <div>
                <label className="label">CVV</label>
                <input className="input-field" placeholder="123" />
              </div>
            </div>
            <label className="auth-checkbox-row">
              <input type="checkbox" />
              Save card for future payments
            </label>
            <button className="btn btn-block pay-btn" type="submit">Pay Rs. 7800 Securely</button>
          </form>

          {paying && (
            <div className="pd-success" style={{ marginTop: 16 }}>
              <strong>✓ Payment successful</strong>
              <p>A receipt has been sent to your email.</p>
            </div>
          )}
        </div>
      </div>

      <div className="pd-card" style={{ margin: '20px 0' }}>
        <div className="pd-card-head">
          <h3>Payment History</h3>
          <a href="#all" className="pd-link">View All</a>
        </div>
        <table className="pd-table">
          <thead><tr><th>Invoice ID</th><th>Date</th><th>Amount</th><th>Status</th><th>Receipt</th></tr></thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.id}>
                <td>{h.id}</td><td>{h.date}</td><td>{h.amount}</td>
                <td><span className="pd-badge green">{h.status}</span></td>
                <td>{h.receipt}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pay-history-footer">
          <span>Showing 4 of 25 payments</span>
          <div className="pay-history-actions">
            <button className="btn btn-ghost" type="button">Prev</button>
            <button className="btn btn-dark" type="button">Next</button>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
