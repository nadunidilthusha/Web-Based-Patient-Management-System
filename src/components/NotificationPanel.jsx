import './NotificationPanel.css';

const notifications = [
  {
    text: 'Your Appointment with Dr.Nuwan Kumara is confirmed for 5 July 2026.',
    date: '1 July 2026',
  },
  {
    text: 'Lab report Blood Test is ready to view.',
    date: '27 June 2026',
  },
  {
    text: 'Payment of RS.3500 is due.',
    date: '29 June 2026',
  },
];

export default function NotificationPanel({ onClose }) {
  return (
    <>
      <div className="notif-backdrop" onClick={onClose} />
      <div className="notif-panel">
        <h2 className="notif-title">Notification</h2>
        <div className="notif-list">
          {notifications.map((n, i) => (
            <div className="notif-item" key={i}>
              <p className="notif-text">{n.text}</p>
              <span className="notif-date">{n.date}</span>
            </div>
          ))}
        </div>
        <a href="#all" className="notif-view-all">View All</a>
      </div>
    </>
  );
}
