import { useRef } from 'react';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { useRoastReveals } from '../animations/useRoastReveals';

const NOTES = [
  'That timer resets every single time you refresh the page.',
  'Those reviews have no faces because they have no people.',
  'This button has been pulsing, uninterrupted, since 2019.',
  'The free starburst is free because it is worth exactly that.',
];

export default function Roast() {
  const scope = useRef(null);
  const reduced = usePrefersReducedMotion();
  useRoastReveals(scope, reduced);
  return (
    <section ref={scope} className="garish" aria-label="Roasting the ugly funnel">
      {NOTES.map((n, i) => (
        <p key={i} data-testid="roast-note" className="roast-note garish-review">{n}</p>
      ))}
    </section>
  );
}
