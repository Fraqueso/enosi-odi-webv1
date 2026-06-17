import BookCallButton from '../components/BookCallButton';

const BULLETS = [
  'I look at your funnel and tell you exactly what is killing conversions.',
  'I rebuild it so it loads clean, reads human, and actually books calls.',
  'You stop sending traffic to something that embarrasses you.',
];

export default function Offer() {
  return (
    <section id="offer" className="payoff payoff-duotone" aria-label="The offer">
      <div className="payoff-inner">
        <p className="payoff-kicker">No Comic Sans involved</p>
        <h2 className="payoff-h1">I'll fix your <span className="payoff-accent">ugly funnel.</span></h2>
        <p className="payoff-lead">
          You sell something good. Your funnel makes it look like a scam. Let's fix that.
        </p>
        <ul className="offer-list">
          {BULLETS.map((b, i) => (
            <li data-testid="offer-bullet" key={i} className="offer-bullet">
              <span className="offer-tick">→</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <BookCallButton className="payoff-cta">Book a call</BookCallButton>
        <p className="payoff-note">
          <b>No retainer trap.</b> One call, one honest read on your funnel. If it is already good, I will say so and we are done.
        </p>
      </div>
    </section>
  );
}
