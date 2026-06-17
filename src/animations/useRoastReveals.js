import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useRoastReveals(scopeRef, reduced) {
  useGSAP(() => {
    if (reduced) return; // reduced motion: notes are visible by default, no animation
    gsap.from('.roast-note', {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.5,
      scrollTrigger: { trigger: scopeRef.current, start: 'top 70%' },
    });
  }, { scope: scopeRef, dependencies: [reduced] });
}
