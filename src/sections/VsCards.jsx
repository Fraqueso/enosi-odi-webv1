const ROWS = [
  { label: 'Typography', ugly: 'Five mismatched fonts and Comic Sans walk into a header.', mine: "One clean type scale. That's the whole trick." },
  { label: 'Social proof', ugly: 'Fourteen testimonials. Zero faces. Zero last names.', mine: 'Real people, real names, real results you can check.' },
  { label: 'Call to action', ugly: 'BUY NOW screamed six times in three colors.', mine: 'One confident ask, in plain language.' },
];

export default function VsCards() {
  return (
    <section className="payoff" aria-label="Ugly versus mine">
      <div className="payoff-inner">
        <p className="payoff-kicker">Same job, done right</p>
        <h2 className="payoff-h2">Three crimes, three <span className="payoff-accent">fixes</span>.</h2>
        <div className="vs-grid">
          {ROWS.map((r) => (
            <div className="vs-row" data-testid="vs-row" key={r.label}>
              <div className="payoff-card vs-ugly">
                <strong>{r.label}</strong>
                <p><span className="vs-mark">✕</span>{r.ugly}</p>
              </div>
              <div className="payoff-card vs-mine">
                <strong>{r.label}</strong>
                <p><span className="vs-mark">✓</span>{r.mine}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="payoff-lead" style={{ fontWeight: 600, color: 'var(--text)' }}>
          Hey... my funnel actually looks like this.
        </p>
        <a className="payoff-cta" href="#offer">See how I'd fix yours</a>
      </div>
    </section>
  );
}
