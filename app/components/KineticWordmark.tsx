'use client';

import React, { useEffect, useId, useMemo, useRef } from 'react';
import { buildWordmarkLayout, GLYPH_H } from '@/lib/wordmark-glyphs';

const WORD = 'BIDYADHAR';
const CHANNELS = [
  { color: '#f7b8cc', lag: 1.0, opacity: 0.92 },
  { color: '#b52652', lag: 0.68, opacity: 0.88 },
  { color: '#faf7f8', lag: 0.44, opacity: 0.95 },
];

/**
 * Playmaker Studio-inspired pointer-reactive variable-width & RGB/Pink-Wine split wordmark.
 * Reacts to cursor sweep with smooth Gaussian width expansion, optical weight boost, and subtle film grain.
 */
export default function KineticWordmark() {
  const uid = useId().replace(/:/g, '');
  const wrapRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => buildWordmarkLayout(WORD), []);

  const viewW = layout.totalWidth + 24;
  const viewX0 = layout.minX - 12;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const svgs = Array.from(wrap.querySelectorAll('svg[data-channel]')) as SVGSVGElement[];
    const letterGroups = svgs.map((svg) =>
      Array.from(svg.querySelectorAll('g[data-li]')) as SVGGElement[]
    );
    const blurs = svgs.map((svg) => svg.querySelector('feGaussianBlur'));

    let pointerFrac: number | null = null;
    let lastMove = 0;
    const t0 = performance.now();
    const state = CHANNELS.map((c) => ({ p: 0.5, amp: 0, lag: c.lag }));
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && !e.buttons) return;
      const rect = wrap.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 120 &&
        e.clientX <= rect.right + 120 &&
        e.clientY >= rect.top - 100 &&
        e.clientY <= rect.bottom + 100
      ) {
        pointerFrac = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        lastMove = performance.now();
      } else {
        pointerFrac = null;
      }
    };

    const onLeave = () => {
      pointerFrac = null;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    const baseWidths = layout.letters.map((l) => l.width);
    const totalBase = baseWidths.reduce((a, b) => a + b, 0);
    const unit = layout.totalWidth / layout.letters.length;
    const cy = GLYPH_H / 2;

    const tick = (now: number) => {
      const hasPointer = pointerFrac !== null && now - lastMove < 2400;
      const idleSec = (now - t0) / 1000;
      const targetFrac = hasPointer
        ? pointerFrac!
        : 0.5 + 0.42 * Math.sin(idleSec * 0.95) * (0.8 + 0.2 * Math.sin(idleSec * 0.41));
      const targetAmp = hasPointer ? 1 : 0.42;

      CHANNELS.forEach((_, ci) => {
        const st = state[ci];
        const k = 0.16 * st.lag;
        st.p += (targetFrac - st.p) * k;
        st.amp += (targetAmp - st.amp) * k;

        const px = layout.minX + st.p * layout.totalWidth;
        const raw = layout.letters.map((L) => {
          const d = (px - L.cx) / unit;
          return Math.exp((-d * d) / (2 * 1.45 * 1.45));
        });

        let widths = baseWidths.map((b, i) => b * (1 + 1.55 * st.amp * raw[i]));
        const sumW = widths.reduce((a, b) => a + b, 0);
        widths = widths.map((w, i) =>
          Math.max(baseWidths[i] * 0.62, Math.min(baseWidths[i] * 1.95, (w * totalBase) / sumW))
        );

        const actualTotal = widths.reduce((a, b) => a + b, 0);
        let x = layout.minX + (totalBase - actualTotal) / 2;

        layout.letters.forEach((L, i) => {
          x += L.leftGap;
          const w = widths[i];
          const sx = w / baseWidths[i];
          const c = x + w / 2;
          x += w;

          const g = letterGroups[ci]?.[i];
          if (!g) return;
          const sy = 1;
          g.setAttribute(
            'transform',
            `translate(${c.toFixed(2)} ${cy}) scale(${sx.toFixed(4)} ${sy}) translate(${(-L.cx).toFixed(2)} ${-cy})`
          );
          const strokeW = Math.max(0, raw[i] * st.amp * 6.5);
          g.setAttribute('stroke-width', strokeW.toFixed(2));
        });

        const blurEl = blurs[ci];
        if (blurEl) {
          const sep = Math.abs(targetFrac - st.p) * 18 * st.amp;
          blurEl.setAttribute('stdDeviation', `${(0.35 + sep).toFixed(2)} 0.35`);
        }
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [layout]);

  return (
    <div
      id="hero-wordmark-target"
      ref={wrapRef}
      className="relative w-full select-none cursor-default"
      aria-label="BIDYADHAR"
    >
      <div className="relative w-full" style={{ aspectRatio: `${viewW} / ${GLYPH_H}` }}>
        {CHANNELS.map((ch, ci) => (
          <svg
            key={ch.color}
            data-channel={ci}
            viewBox={`${viewX0} 0 ${viewW} ${GLYPH_H}`}
            className="absolute inset-0 w-full h-full overflow-visible"
            style={{
              fill: ch.color,
              stroke: ch.color,
              opacity: ch.opacity,
              mixBlendMode: 'screen',
            }}
            aria-hidden="true"
          >
            <defs>
              <filter id={`${uid}-fx-${ci}`} x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="0.35" result="soft" />
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.85"
                  numOctaves="2"
                  seed={17 + ci * 13}
                  result="noise"
                />
                <feColorMatrix
                  type="matrix"
                  in="noise"
                  values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.18 0 0 0 0.88"
                  result="grain"
                />
                <feComposite in="soft" in2="grain" operator="in" />
              </filter>
            </defs>
            <g filter={`url(#${uid}-fx-${ci})`}>
              {layout.letters.map((L, li) => (
                <g
                  key={li}
                  data-li={li}
                  transform={`translate(${L.cx - L.glyph.x0 - L.width / 2} 0)`}
                  strokeLinejoin="round"
                >
                  <path
                    d={L.glyph.d}
                    transform={`translate(${L.cx - (L.glyph.x0 + L.glyph.x1) / 2} 0)`}
                  />
                </g>
              ))}
            </g>
          </svg>
        ))}
      </div>
    </div>
  );
}
