const ROWS = [
  { label: 'Typography', ugly: 'Five mismatched fonts and Comic Sans walk into a header.', mine: 'One clean type scale. That is the whole trick.' },
  { label: 'Social proof', ugly: 'Fourteen testimonials. Zero faces. Zero last names.', mine: 'Real people, real names, real results you can check.' },
  { label: 'Call to action', ugly: 'BUY NOW screamed six times in three colors.', mine: 'One confident ask, in plain language.' },
];

export default function VsCards() {
  return (
    <section className="payoff" aria-label="Ugly versus mine">
      <p className="payoff-kicker">Same job, done right</p>
      <div className="vs-grid">
        {ROWS.map((r) => (
          <div className="vs-row" data-testid="vs-row" key={r.label}>
            <div className="payoff-card" style={{ borderColor: '#b30000' }}>
              <strong>{r.label}</strong>
              <p style={{ color: '#ff9b9b' }}>✕ {r.ugly}</p>
            </div>
            <div className="payoff-card">
              <strong className="payoff-accent">{r.label}</strong>
              <p style={{ color: '#cfd3ff' }}>✓ {r.mine}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="payoff-lead" style={{ fontWeight: 600 }}>
        Hey... my funnel actually looks like this.
      </p>
    </section>
  );
}
