import { usePrefersReducedMotion } from '../animations/usePrefersReducedMotion';
import { JARGON_BLOCK, TRUST_LOGO_COUNT } from '../data/jargon';

export default function JargonWall() {
  const reduced = usePrefersReducedMotion();
  return (
    <section className="corp" aria-label="What a generic B2B AI SaaS company does">
      <p className="corp-eyebrow">Synrgy.ai</p>
      <h2 style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', margin: '0.5rem 0' }}>
        The AI-native growth platform for modern teams
      </h2>
      <div className="corp-trust" aria-hidden="true">
        {Array.from({ length: TRUST_LOGO_COUNT }).map((_, i) => (
          <span className="corp-logo" key={i} />
        ))}
      </div>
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
