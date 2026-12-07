'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Playmaker Studio-exact GSAP ScrollTrigger polygon-morphing grainy orbs.
 * Morphs smoothly from obsidian-wine spheres with light-pink rim glow into geometric + crosshairs along scroll.
 */
export default function GrainyOrbs() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const orbs = Array.from(layer.querySelectorAll('.pm-orb')) as HTMLElement[];
    if (orbs.length < 3) return;

    const vw = (n: number) => () => (window.innerWidth * n) / 100;
    const vh = (n: number) => () => (window.innerHeight * n) / 100;

    // 120 angular rays + exact + corner angles so circle <-> + morph is smooth
    const W = 0.32;
    const angles: number[] = [];
    for (let k = 0; k < 100; k++) angles.push(((k + 0.5) * 2 * Math.PI) / 100);
    const corner = Math.atan(W);
    for (let c = 0; c < 4; c++) {
      const q = (c * Math.PI) / 2;
      angles.push(q - corner, q + corner, q + Math.PI / 4);
    }
    const sorted = angles
      .map((a) => (a + 2 * Math.PI) % (2 * Math.PI))
      .sort((a, b) => a - b);

    const plusR = (a: number) => {
      const s = Math.abs(Math.sin(a)) || 1e-6;
      const co = Math.abs(Math.cos(a)) || 1e-6;
      return Math.max(Math.min(W / s, 1 / co), Math.min(W / co, 1 / s));
    };

    const PR = sorted.map(plusR);
    const COS = sorted.map(Math.cos);
    const SIN = sorted.map(Math.sin);

    const applyShape = (el: HTMLElement, morph: number, rot: number) => {
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const pts: string[] = [];
      for (let k = 0; k < sorted.length; k++) {
        const r = 50 * (1 + (PR[k] - 1) * morph);
        const x = 50 + r * (COS[k] * cr - SIN[k] * sr);
        const y = 50 + r * (SIN[k] * cr + COS[k] * sr);
        pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
      }
      el.style.clipPath = `polygon(${pts.join(',')})`;
      el.style.setProperty('--pm-light', Math.max(0, 1 - morph * 1.5).toFixed(3));
    };

    const step = 12.2;
    const home = [
      { x: -3.5, y: 20 },
      { x: -3.5 + step, y: 20 + step * 1.5 },
      { x: -3.5 + step * 2, y: 20 + step * 3.0 },
    ];

    orbs.forEach((o, i) => {
      gsap.set(o, { x: vw(home[i].x), y: vh(home[i].y) });
      const inner = o.firstElementChild as HTMLElement | null;
      if (inner) applyShape(inner, 0, 0);
    });

    gsap.to(layer, { opacity: 0.65, duration: 1.4, ease: 'power2.out', delay: 0.3 });

    const paths = [
      [[0, -3.5, 20, 1], [0.25, 14, -6, 1.25], [0.5, 62, -8, 1.3], [0.75, 80, 44, 1.15], [1, 56, 28, 1]],
      [[0, home[1].x, home[1].y, 1], [0.25, 68, 36, 1.15], [0.5, 78, 60, 1.2], [0.75, 28, 68, 1.25], [1, 56 + step, 28 + step * 1.5, 1]],
      [[0, home[2].x, home[2].y, 1], [0.25, -4, 76, 1.18], [0.5, 12, 88, 1.22], [0.75, 48, 88, 1.2], [1, 56 + step * 2, 28 + step * 3.0, 1]],
    ];

    const morphTargets = [
      { m: 0, rot: 0 },
      { m: 0, rot: 0 },
      { m: 0, rot: 0 },
    ];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      paths.forEach((pts, i) => {
        for (let k = 1; k < pts.length; k++) {
          const [t, px, py, sc] = pts[k];
          const prevT = pts[k - 1][0];
          tl.to(orbs[i], { x: vw(px), y: vh(py), scale: sc, duration: t - prevT }, prevT);
        }
      });

      // Morph spheres into + mid-scroll and back
      morphTargets.forEach((st, i) => {
        const inner = orbs[i].firstElementChild as HTMLElement | null;
        if (!inner) return;
        tl.to(
          st,
          {
            m: 1,
            rot: (i % 2 === 0 ? 1 : -1) * Math.PI * 0.65,
            duration: 0.45,
            onUpdate: () => applyShape(inner, st.m, st.rot),
          },
          0.12
        ).to(
          st,
          {
            m: 0,
            rot: (i % 2 === 0 ? 1 : -1) * Math.PI * 1.25,
            duration: 0.4,
            onUpdate: () => applyShape(inner, st.m, st.rot),
          },
          0.58
        );
      });
    }, layerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={layerRef} className="pm-orbs hidden md:block opacity-0" aria-hidden="true">
      <div className="pm-orb" style={{ zIndex: 3 }}>
        <div className="pm-orb_in" />
      </div>
      <div className="pm-orb" style={{ zIndex: 2 }}>
        <div className="pm-orb_in" />
      </div>
      <div className="pm-orb" style={{ zIndex: 1 }}>
        <div className="pm-orb_in" />
      </div>
    </div>
  );
}
