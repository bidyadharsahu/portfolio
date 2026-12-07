'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Playmaker Studio chromatic word-by-word scroll reveal.
 * Words arrive softly blurred with a Light Pink & Wine split shadow and resolve cleanly on scroll.
 */
export default function PlaymakerIntro({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMob = window.matchMedia('(max-width: 767px)').matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const spans = Array.from(el.querySelectorAll('.pm-intro-word'));
      if (!spans.length) return;

      if (isMob) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.0,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
        return;
      }

      const split =
        '-0.1em 0em 0px rgba(247,184,204,0.85), 0.1em 0em 0px rgba(146,27,61,0.85)';
      const kick =
        '-0.04em 0em 0px rgba(247,184,204,0.6), 0.04em 0em 0px rgba(146,27,61,0.6)';
      const join = '0em 0em 0px rgba(247,184,204,0), 0em 0em 0px rgba(146,27,61,0)';

      const tl = gsap
        .timeline({ paused: true })
        .fromTo(
          spans,
          { opacity: 0.08, y: '0.32em', filter: 'blur(7px)', textShadow: split },
          {
            opacity: 0.45,
            y: 0,
            filter: 'blur(2px)',
            textShadow: kick,
            duration: 0.45,
            stagger: 0.08,
            ease: 'none',
          },
          0
        )
        .to(
          spans,
          {
            opacity: 1,
            filter: 'blur(0px)',
            textShadow: join,
            duration: 0.45,
            stagger: 0.08,
            ease: 'none',
          },
          0.65
        );

      let shown = 0;
      const reveal = (p: number) => {
        if (p > shown) {
          shown = p;
          gsap.to(tl, { progress: shown, duration: 0.45, ease: 'power1.out', overwrite: true });
        }
      };

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        end: 'bottom 44%',
        onUpdate: (self) => reveal(self.progress),
      });
      reveal(st.progress);
    }, headingRef);

    return () => ctx.revert();
  }, [text]);

  return (
    <h2 ref={headingRef} aria-label={text} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="pm-intro-word inline-block will-change-transform">{word}</span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </h2>
  );
}
