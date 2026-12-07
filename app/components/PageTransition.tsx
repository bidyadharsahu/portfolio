'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

/**
 * Playmaker-inspired single-sheet page transition veil on route navigation.
 */
export default function PageTransition() {
  const pathname = usePathname();
  const veilRef = useRef<HTMLDivElement>(null);
  const firstMount = useRef(true);

  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false;
      return;
    }
    const veil = veilRef.current;
    if (!veil) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.killTweensOf(veil);
    gsap.fromTo(
      veil,
      { autoAlpha: 0.92 },
      { autoAlpha: 0, duration: 0.55, ease: 'power2.out', clearProps: 'visibility' }
    );
  }, [pathname]);

  return (
    <div
      ref={veilRef}
      aria-hidden="true"
      className="fixed inset-0 z-[850] pointer-events-none opacity-0 bg-[#0b0a0d]"
    />
  );
}
