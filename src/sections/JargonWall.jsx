import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { JARGON_BLOCK, BRAG_POINTS } from '../data/jargon';

export default function JargonWall() {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="corp" aria-label="An endless wall of credibility">
      <p className="corp-eyebrow">Why you can trust us</p>
      <h2 className="corp-h2">Here is everything it takes (allegedly)</h2>
      <ol className="corp-points">
        {BRAG_POINTS.map((p, i) => (
          <li key={i}><span className="corp-num">{i + 1}.</span> {p}</li>
        ))}
      </ol>
      <div className={`corp-wall${reduced ? ' is-paused' : ''}`}>
        <div className="corp-track">
          <p data-testid="jargon-copy">{JARGON_BLOCK}</p>
          <p data-testid="jargon-copy" aria-hidden="true">{JARGON_BLOCK}</p>
        </div>
      </div>
      <p className="corp-caption">(still loading what they actually do...)</p>
    </section>
  );
}
