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

    let pointerFrac = 0.5;
    let isHovering = false;
    const state = CHANNELS.map((c) => ({ p: 0.5, amp: 0, lag: c.lag }));
    let rafId = 0;

    const resetRest = () => {
      CHANNELS.forEach((_, ci) => {
        state[ci].amp = 0;
        letterGroups[ci]?.forEach((g) => {
          g.setAttribute('transform', 'translate(0 0)');
          g.setAttribute('stroke-width', '0');
        });
        blurs[ci]?.setAttribute('stdDeviation', '0.01 0.01');
      });
    };

    const baseWidths = layout.letters.map((l) => l.width);
    const totalBase = baseWidths.reduce((a, b) => a + b, 0);
    const unit = layout.totalWidth / layout.letters.length;
    const cy = GLYPH_H / 2;

    const tick = () => {
      rafId = 0;
      const targetFrac = pointerFrac;
      const targetAmp = isHovering ? 1 : 0;
      let maxDelta = 0;

      CHANNELS.forEach((_, ci) => {
        const st = state[ci];
        if (!isHovering && st.amp < 0.002) {
          st.p = targetFrac;
        }
        const k = 0.18 * st.lag;
        const dp = (targetFrac - st.p) * k;
        const da = (targetAmp - st.amp) * k;
        st.p += dp;
        st.amp += da;

        maxDelta = Math.max(maxDelta, Math.abs(targetFrac - st.p), Math.abs(targetAmp - st.amp));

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
          g.setAttribute(
            'transform',
            `translate(${c.toFixed(2)} ${cy}) scale(${sx.toFixed(4)} 1) translate(${(-L.cx).toFixed(2)} ${-cy})`
          );
          const strokeW = Math.max(0, raw[i] * st.amp * 6.5);
          g.setAttribute('stroke-width', strokeW.toFixed(2));
        });

        const blurEl = blurs[ci];
        if (blurEl) {
          const sep = Math.abs(targetFrac - st.p) * 18 * st.amp;
          blurEl.setAttribute('stdDeviation', `${(0.01 + sep).toFixed(2)} 0.01`);
        }
      });

      if (maxDelta > 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else if (!isHovering) {
        resetRest();
      }
    };

    const ensureTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && !e.buttons) return;
      const rect = wrap.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      if (!isHovering) {
        // Snap lagging origins cleanly on entry so initial hover expands directly under pointer
        CHANNELS.forEach((_, ci) => {
          if (state[ci].amp < 0.01) {
            state[ci].p = frac;
          }
        });
      }
      isHovering = true;
      pointerFrac = frac;
      ensureTick();
    };

    const onLeave = () => {
      isHovering = false;
      ensureTick();
    };

    resetRest();
    wrap.addEventListener('pointerenter', onMove, { passive: true });
    wrap.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      wrap.removeEventListener('pointerenter', onMove);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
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
                <feGaussianBlur stdDeviation="0.01" result="soft" />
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
                  transform="translate(0 0)"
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
