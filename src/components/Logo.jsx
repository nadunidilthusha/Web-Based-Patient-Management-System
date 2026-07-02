export default function Logo({ light }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect width="26" height="26" rx="8" fill="#2F6FED" />
        <path d="M13 6.5V19.5M6.5 13H19.5" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 18,
        letterSpacing: '-0.02em',
        color: light ? '#fff' : 'var(--ink)',
      }}>
        MediCare
      </span>
    </div>
  );
}
