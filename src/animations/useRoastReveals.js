import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useRoastReveals(scopeRef, reduced) {
  useGSAP(() => {
    if (reduced) return; // reduced motion: notes are visible by default, no animation
    // Transform-only (no opacity:0) so notes can never get stuck invisible.
    gsap.from('.roast-note', {
      y: 22,
      stagger: 0.12,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: { trigger: scopeRef.current, start: 'top 75%' },
    });
  }, { scope: scopeRef, dependencies: [reduced] });
}
