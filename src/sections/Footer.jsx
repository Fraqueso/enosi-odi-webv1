export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="payoff" style={{ paddingBottom: '3rem' }}>
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        <img
          src="/cd-image.png"
          alt="EnosiOdi"
          width={120}
          height={120}
          style={{ borderRadius: '50%', objectFit: 'cover' }}
        />
      </button>
      <p style={{ letterSpacing: '0.12em', marginTop: '1rem' }}>EnosiOdi</p>
      <p style={{ color: '#7a7a85', fontSize: '0.8rem' }}>© 2026 EnosiOdi. No funnels were harmed beyond repair.</p>
    </footer>
  );
}
