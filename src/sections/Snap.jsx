import { useRef } from 'react';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { useSnapTimeline } from '../animations/useSnapTimeline';

export default function Snap() {
  const scope = useRef(null);
  const reduced = usePrefersReducedMotion();
  useSnapTimeline(scope, reduced);
  return (
    <section ref={scope} className="snapcut" aria-label="The reveal">
      <p className="snap-ugly">Their funnel screams.</p>
      <div className="snap-clean">
        <h2 className="payoff-h2">Mine don't.</h2>
      </div>
    </section>
  );
}
