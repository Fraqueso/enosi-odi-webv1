import { BOOKING_URL } from '../data/constants';

export default function YikesCta() {
  return (
    <section className="payoff" aria-label="Yikes">
      <p className="payoff-lead">Seen enough?</p>
      <a className="yikes-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        <span className="yikes-rest">Yikes.</span>
        <span className="yikes-hover">Book a call &#8594;</span>
      </a>
    </section>
  );
}
