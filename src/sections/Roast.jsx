import { useRef } from 'react';
import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { useRoastReveals } from '../animations/useRoastReveals';

const NOTES = [
  'That countdown resets the second you refresh. Nothing actually closes at midnight.',
  'The "$9,997 value" is a number somebody invented in a Google Doc on a Tuesday.',
  'Those five star reviews have no faces, no last names, and no proof they exist.',
  'The "as seen on" logos are not partnerships. They are just logos you can paste.',
  'Three different fonts, a fake video, and a discount sticker. On purpose.',
];

export default function Roast() {
  const scope = useRef(null);
  const reduced = usePrefersReducedMotion();
  useRoastReveals(scope, reduced);
  return (
    <section ref={scope} className="roast" aria-label="Roasting the funnel above">
      <div className="payoff-inner">
        <p className="payoff-kicker">Let's count the crimes</p>
        <h2 className="payoff-h2">None of that was an accident.</h2>
        <div className="roast-notes">
          {NOTES.map((n, i) => (
            <p key={i} data-testid="roast-note" className="roast-note">{n}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
