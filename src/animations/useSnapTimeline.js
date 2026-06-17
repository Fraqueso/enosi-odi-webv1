import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSnapTimeline(scopeRef, reduced) {
  useGSAP(() => {
    if (reduced) {
      // Hard cut: clean layer visible, ugly layer hidden, no pinning.
      gsap.set('.snap-ugly', { autoAlpha: 0 });
      gsap.set('.snap-clean', { autoAlpha: 1 });
      return;
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scopeRef.current,
        start: 'top top',
        end: '+=120%',
        scrub: true,
        pin: true,
      },
    });
    tl.to('.snap-ugly', { autoAlpha: 0, filter: 'blur(20px)', scale: 1.1, duration: 1 })
      .fromTo('.snap-clean', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1 }, '<0.2');
  }, { scope: scopeRef, dependencies: [reduced] });
}
