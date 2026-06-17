import { useRef } from 'react';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { useSnapTimeline } from '../animations/useSnapTimeline';

export default function Snap() {
  const scope = useRef(null);
  const reduced = usePrefersReducedMotion();
  useSnapTimeline(scope, reduced);
  return (
    <section ref={scope} className="payoff" aria-label="The reveal" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <div className="snap-ugly garish-headline" aria-hidden="true">BUY NOW!!!</div>
      <div className="snap-clean">
        <p className="payoff-kicker">Yours yells</p>
        <h2 className="payoff-h2">Mine don't.</h2>
      </div>
    </section>
  );
}
