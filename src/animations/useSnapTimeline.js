import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// The cut: after the chaos of Act 1, this lands as a quiet, contained
// full-screen reveal. No pinning, no scroll void. Just a calm fade-up.
export function useSnapTimeline(scopeRef, reduced) {
  useGSAP(() => {
    if (reduced) return; // reduced motion: line is visible by default
    // Transform-only reveals: content is NEVER hidden (no opacity:0), so the
    // line can never get stuck invisible if a trigger does not fire.
    gsap.from('.snap-ugly', {
      y: 14,
      duration: 0.7,
      scrollTrigger: { trigger: scopeRef.current, start: 'top 72%' },
    });
    gsap.from('.snap-clean', {
      y: 44,
      scale: 0.965,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: scopeRef.current, start: 'top 62%' },
    });
  }, { scope: scopeRef, dependencies: [reduced] });
}
