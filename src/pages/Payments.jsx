import { useState } from 'react';
import PatientShell from '../components/PatientShell';
import './pages.css';

const billing = [
  { label: 'Consultation Fee', value: 'Rs.5,000.00' },
  { label: 'Laboratory Charges', value: 'Rs.2,500.00' },
  { label: 'Medicine Charges', value: 'Rs.3,150.00' },
  { label: 'Other Charges', value: 'Rs.700.00' },
];
const total = 'Rs.9,340.00';

const methods = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'bank', label: 'Online Banking' },
  { id: 'wallet', label: 'Digital Wallet' },
];

function makeReceiptNumber() {
  return 'PAY' + Math.floor(100000 + Math.random() * 900000);
}

export default function Payments() {
  const [method, setMethod] = useState('card');
  const [receipt, setReceipt] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    setReceipt({ number: makeReceiptNumber(), amount: total, date: '27 June 2026, 10:35 AM' });
  };

  return (
    <PatientShell title="Make Payment" breadcrumb="Dashboard  ›  Payments  ›  Make Payment">
      <div className="grid grid-2">
        <div className="card section-card">
          <div className="section-header"><h3>Billing Summary</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {billing.map((b) => (
              <div key={b.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: 'var(--gray-600)' }}>{b.label}</span>
                <span>{b.value}</span>
              </div>
            ))}
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginTop: 16, paddingTop: 16,
            borderTop: '1px solid #EEF1F6', fontWeight: 700, fontSize: 15,
          }}>
            <span>Total Amount</span>
            <span style={{ color: 'var(--blue-600)' }}>{total}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card section-card">
            <div className="section-header"><h3>Select Payment Method</h3></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {methods.map((m) => (
                <label key={m.id} className={'payment-method' + (method === m.id ? ' selected' : '')}>
                  <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
          </div>

          {method === 'card' && (
            <div className="card section-card">
              <div className="section-header"><h3>Card Details</h3></div>
              <form onSubmit={onSubmit}>
                <div style={{ marginBottom: 14 }}>
                  <label className="label" htmlFor="cardnum">Card Number</label>
                  <input className="input-field" id="cardnum" placeholder="1234 5678 9012 3456" />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label className="label" htmlFor="cardname">Name on Card</label>
                  <input className="input-field" id="cardname" placeholder="Chamindu Nimesh" />
                </div>
                <div className="form-row">
                  <div>
                    <label className="label" htmlFor="exp">Expiry Date</label>
                    <input className="input-field" id="exp" placeholder="MM / YY" />
                  </div>
                  <div>
                    <label className="label" htmlFor="cvv">CVV</label>
                    <input className="input-field" id="cvv" placeholder="123" />
                  </div>
                </div>
                <button className="btn btn-primary btn-block" type="submit">Pay {total}</button>
              </form>
            </div>
          )}

          {receipt && (
            <div className="card payment-success">
              <div className="payment-success-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <strong>Payment Successful!</strong>
              <p>Receipt Number: {receipt.number}</p>
              <p>Amount Paid: {receipt.amount}</p>
              <p>Date: {receipt.date}</p>
              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button className="btn btn-primary">Download Receipt</button>
                <button className="btn btn-ghost">Back to Dashboard</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PatientShell>
  );
}
