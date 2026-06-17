import BookCallButton from '../components/BookCallButton';

const BULLETS = [
  'I look at your funnel and tell you exactly what is killing conversions.',
  'I rebuild it so it loads clean, reads human, and actually books calls.',
  'You stop sending traffic to something that embarrasses you.',
];

export default function Offer() {
  return (
    <section id="offer" className="payoff payoff-duotone" aria-label="The offer">
      <p className="payoff-kicker">No Comic Sans involved</p>
      <h2 className="payoff-h1">I'll fix your ugly funnel.</h2>
      <p className="payoff-lead">
        You sell something good. Your funnel makes it look like a scam. Let us fix that.
      </p>
      <ul style={{ listStyle: 'none', padding: 0, maxWidth: '46ch', margin: '1.5rem auto', textAlign: 'left' }}>
        {BULLETS.map((b, i) => (
          <li data-testid="offer-bullet" key={i} style={{ margin: '0.75rem 0', color: '#dcdce6' }}>
            <span className="payoff-accent">→</span> {b}
          </li>
        ))}
      </ul>
      <BookCallButton className="payoff-cta">Book a call</BookCallButton>
    </section>
  );
}
