'use client';

import { useEffect, useState } from 'react';
import { CONDENSED_GLYPHS, GLYPH_H, SCRAMBLE_POOL } from '@/lib/wordmark-glyphs';

const TARGET_WORD = 'BIDYADHAR';
const N = TARGET_WORD.length;
const CELL_W = 104;
const TOTAL_W = N * CELL_W;

/**
 * Playmaker Studio-style 00->100 counter -> glyph scramble -> BIDYADHAR scale-up & handover preloader.
 * Plays once per session on initial entry (skipped on reduced-motion).
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [chars, setChars] = useState<string[]>(() => TARGET_WORD.split(''));
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'count' | 'scramble' | 'hold' | 'grow' | 'fade'>('count');
  const [growTransform, setGrowTransform] = useState({ scale: 1, y: 0, opacity: 1, bgAlpha: 1 });

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const seen = sessionStorage.getItem('bs_pm_loader_seen');
    if (seen) return;

    sessionStorage.setItem('bs_pm_loader_seen', '1');
    setVisible(true);
    document.documentElement.style.overflow = 'hidden';

    const t0 = performance.now();
    const COUNT_MS = 1250;
    const SCRAMBLE_MS = 650;
    const HOLD_MS = 260;
    const GROW_MS = 820;

    let currentPhase: 'count' | 'scramble' | 'hold' | 'grow' | 'fade' = 'count';
    let phaseStart = t0;
    let rafId = 0;

    const currentChars = Array.from({ length: N }, () =>
      SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)]
    );
    const nextFlip = Array.from({ length: N }, () => 0);
    const settleAt = Array.from(
      { length: N },
      (_, i) => 0.25 + 0.65 * (i / Math.max(1, N - 1))
    );

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInOutQuart = (x: number) =>
      x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;

    const frame = (now: number) => {
      const elapsed = now - phaseStart;

      if (currentPhase === 'count') {
        const p = easeOutCubic(Math.min(1, (now - t0) / COUNT_MS));
        const pct = Math.min(100, Math.floor(p * 100));
        setProgress(pct);

        const digits = `${pct}%`;
        for (let i = 0; i < N; i++) {
          const di = i - (N - digits.length);
          if (di >= 0) {
            currentChars[i] = digits[di];
          } else if (now >= nextFlip[i]) {
            currentChars[i] = SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)];
            nextFlip[i] = now + 65 + Math.random() * 60;
          }
        }
        setChars([...currentChars]);

        if (pct >= 100) {
          currentPhase = 'scramble';
          phaseStart = now;
          setPhase('scramble');
        }
      } else if (currentPhase === 'scramble') {
        const u = Math.min(1, elapsed / SCRAMBLE_MS);
        for (let i = 0; i < N; i++) {
          if (u >= settleAt[i]) {
            currentChars[i] = TARGET_WORD[i];
          } else if (now >= nextFlip[i]) {
            currentChars[i] = SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)];
            nextFlip[i] = now + 55 + Math.random() * 55;
          }
        }
        setChars([...currentChars]);

        if (u >= 1) {
          currentPhase = 'hold';
          phaseStart = now;
          setPhase('hold');
          setChars(TARGET_WORD.split(''));
        }
      } else if (currentPhase === 'hold') {
        if (elapsed >= HOLD_MS) {
          currentPhase = 'grow';
          phaseStart = now;
          setPhase('grow');
        }
      } else if (currentPhase === 'grow') {
        const g = Math.min(1, elapsed / GROW_MS);
        const eased = easeInOutQuart(g);

        const targetEl = document.getElementById('hero-wordmark-target');
        let targetScale = 2.6;
        let targetY = -window.innerHeight * 0.24;

        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          if (rect.width > 0) {
            const baseW = Math.min(window.innerWidth * 0.44, 420);
            targetScale = rect.width / baseW;
            targetY = rect.top + rect.height / 2 - window.innerHeight / 2;
          }
        }

        const scale = 1 + (targetScale - 1) * eased;
        const y = targetY * eased;
        const bgAlpha = Math.max(0, 1 - Math.max(0, (g - 0.15) / 0.55));
        const opacity = g > 0.72 ? Math.max(0, 1 - (g - 0.72) / 0.28) : 1;

        setGrowTransform({ scale, y, opacity, bgAlpha });

        if (g >= 1) {
          currentPhase = 'fade';
          setPhase('fade');
          document.documentElement.style.overflow = '';
          window.dispatchEvent(new Event('bs:preloader-done'));
          setVisible(false);
          return;
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (!visible || phase === 'fade') return null;

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[950] flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: `rgba(11, 10, 13, ${growTransform.bgAlpha})`,
        pointerEvents: phase === 'grow' ? 'none' : 'auto',
      }}
    >
      {/* Top Playmaker meta strip */}
      <div
        className="absolute top-6 left-[3.8125vw] right-[3.8125vw] flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#918990] transition-opacity duration-300"
        style={{ opacity: phase === 'grow' ? 0 : 0.75 }}
      >
        <span>AI-CREATIVE STUDIO</span>
        <span className="text-[#f7b8cc]">EST — 2027 // DEBAGARH, IN</span>
      </div>

      {/* Multi-channel RGB/Pink/Wine kinetic SVG wordmark */}
      <div
        className="relative w-[44vw] max-w-[420px] min-w-[260px]"
        style={{
          transform: `translate3d(0, ${growTransform.y}px, 0) scale(${growTransform.scale})`,
          opacity: growTransform.opacity,
          willChange: 'transform, opacity',
        }}
      >
        <div className="relative w-full" style={{ aspectRatio: `${TOTAL_W} / ${GLYPH_H}` }}>
          {[
            { color: '#f7b8cc', dx: phase === 'grow' ? 0 : -2 },
            { color: '#921b3d', dx: phase === 'grow' ? 0 : 2 },
            { color: '#faf7f8', dx: 0 },
          ].map((ch, idx) => (
            <svg
              key={idx}
              viewBox={`0 0 ${TOTAL_W} ${GLYPH_H}`}
              className="absolute inset-0 w-full h-full overflow-visible"
              style={{
                fill: ch.color,
                mixBlendMode: 'screen',
                transform: ch.dx ? `translateX(${ch.dx}px)` : undefined,
              }}
              aria-hidden="true"
            >
              {chars.map((c, ci) => {
                const glyph = CONDENSED_GLYPHS[c] || CONDENSED_GLYPHS['0'];
                return (
                  <path
                    key={ci}
                    d={glyph.d}
                    transform={`translate(${ci * CELL_W} 0)`}
                  />
                );
              })}
            </svg>
          ))}
        </div>
      </div>

      {/* Bottom counter + hair-line progress */}
      <div
        className="absolute bottom-7 left-[3.8125vw] right-[3.8125vw] flex items-end justify-between font-mono text-xs text-[#918990] transition-opacity duration-300"
        style={{ opacity: phase === 'grow' ? 0 : 0.85 }}
      >
        <span>CLOUD • WEB3 • SPATIAL</span>
        <span className="tabular-nums text-[#f7b8cc]">{String(progress).padStart(3, '0')}%</span>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10"
        style={{ opacity: phase === 'grow' ? 0 : 1 }}
      >
        <div
          className="h-full bg-gradient-to-r from-[#6b122b] via-[#f7b8cc] to-[#faf7f8] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
