import { SINS } from '../data/sins';

export default function HallOfShame() {
  return (
    <section className="payoff" aria-label="Hall of shame">
      <p className="payoff-kicker">The hall of shame</p>
      <h2 className="payoff-h2">The greatest hits</h2>
      <div className="sin-grid">
        {SINS.map((s) => (
          <figure className="payoff-card" data-testid="sin-card" key={s.id} style={{ margin: 0, textAlign: 'left' }}>
            <strong className="payoff-accent">{s.title}</strong>
            <figcaption style={{ color: '#c9cad6', marginTop: '0.5rem' }}>{s.plaque}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
