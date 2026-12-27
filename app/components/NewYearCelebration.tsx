'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PenTool, Snowflake, Sparkles, X } from 'lucide-react';

// Active from today (Dec 27, 2026 00:00 IST) until Jan 15, 2027 00:00 IST (disappears on Jan 15, 2027)
const FESTIVAL_START_MS = new Date('2026-12-27T00:00:00+05:30').getTime();
const NEW_YEAR_2027_MS = new Date('2027-01-01T00:00:00+05:30').getTime();
const FESTIVAL_END_MS = new Date('2027-01-15T00:00:00+05:30').getTime();

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
  pink: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  twinkle: boolean;
}

interface DoodleNode {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  star: boolean;
}

const FIRECRACKER_PALETTE = ['#f7b8cc', '#fce3ec', '#faf7f8', '#b52652', '#ffd6e6'];

function formatCountdown(diffMs: number) {
  const s = Math.max(0, Math.floor(diffMs / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return {
    d: String(d).padStart(2, '0'),
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
    sec: String(sec).padStart(2, '0'),
  };
}

export default function NewYearCelebration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rocketsRef = useRef<Rocket[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const doodlesRef = useRef<DoodleNode[]>([]);
  const lastDoodlePtRef = useRef<{ x: number; y: number } | null>(null);

  const [isActive, setIsActive] = useState(false);
  const [isNewYear, setIsNewYear] = useState(false);
  const [countdown, setCountdown] = useState(() => formatCountdown(NEW_YEAR_2027_MS - Date.now()));
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [doodleMode, setDoodleMode] = useState(false);
  const [cardMinimized, setCardMinimized] = useState(false);
  const [entranceReady, setEntranceReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const spawnBurst = useCallback((bx: number, by: number, count = 46) => {
    const baseColor = FIRECRACKER_PALETTE[Math.floor(Math.random() * FIRECRACKER_PALETTE.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = 1.6 + Math.random() * 4.4;
      const useAccent = i % 3 === 0;
      sparksRef.current.push({
        x: bx,
        y: by,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        size: 1.3 + Math.random() * 1.9,
        color: useAccent ? '#faf7f8' : baseColor,
        twinkle: i % 4 === 0,
      });
    }
    // Inner champagne ring
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14;
      const speed = 0.9 + Math.random() * 1.2;
      sparksRef.current.push({
        x: bx,
        y: by,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 34 + Math.random() * 16,
        size: 1.2,
        color: '#f7b8cc',
        twinkle: true,
      });
    }
  }, []);

  const launchSalute = useCallback((salvos = 4) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < salvos; i++) {
      setTimeout(() => {
        const startX = w * (0.16 + ((i + 0.5) / salvos) * 0.68) + (Math.random() - 0.5) * 60;
        const targetY = h * (0.16 + Math.random() * 0.24);
        rocketsRef.current.push({
          x: startX,
          y: h + 12,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -(8.8 + Math.random() * 3.2),
          targetY,
          color: FIRECRACKER_PALETTE[i % FIRECRACKER_PALETTE.length],
          trail: [],
        });
      }, i * 280);
    }
  }, []);

  // Strict seasonal date gate + countdown ticker (auto-disappears on Jan 15, 2027 00:00 IST)
  useEffect(() => {
    const syncWindow = () => {
      const now = Date.now();
      const sp = new URLSearchParams(window.location.search);
      const force = sp.get('newyear') === '1';
      const active = force || (now >= FESTIVAL_START_MS && now < FESTIVAL_END_MS);
      setIsActive(active);
      setIsNewYear(now >= NEW_YEAR_2027_MS);
      if (now < NEW_YEAR_2027_MS) {
        setCountdown(formatCountdown(NEW_YEAR_2027_MS - now));
      }
    };

    syncWindow();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(reduce);

    if (sessionStorage.getItem('bs_ny_card_min') === '1') {
      setCardMinimized(true);
    }

    const timer = setInterval(syncWindow, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fire opening celebration burst & show greeting right after Preloader finishes
  useEffect(() => {
    if (!isActive) return;

    const triggerOpening = () => {
      setEntranceReady(true);
      if (reducedMotion || sessionStorage.getItem('bs_ny_burst_seen')) return;
      sessionStorage.setItem('bs_ny_burst_seen', '1');
      launchSalute(4);
    };

    const onPreloaderDone = () => {
      setTimeout(triggerOpening, 160);
    };

    window.addEventListener('bs:preloader-done', onPreloaderDone);

    // If preloader already finished or reduced motion skipped it, open cleanly
    const checkTimer = setTimeout(() => {
      if (!document.querySelector('[aria-label="Loading portfolio"]')) {
        triggerOpening();
      }
    }, 350);

    // Hard safety cap so greeting always shows even if loader DOM changes
    const maxTimer = setTimeout(triggerOpening, 3400);

    return () => {
      window.removeEventListener('bs:preloader-done', onPreloaderDone);
      clearTimeout(checkTimer);
      clearTimeout(maxTimer);
    };
  }, [isActive, reducedMotion, launchSalute]);

  // Ambient snowfall + firecracker physics + sparkler doodle trail canvas
  useEffect(() => {
    if (!isActive || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const flakeCount = width < 768 ? 30 : 52;
    const flakes: SnowFlake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.1,
      vy: 0.45 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.28 + Math.random() * 0.48,
      pink: i % 4 === 0,
    }));

    const drawStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y + r);
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Delicate Snowfall
      if (snowEnabled) {
        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(now * 0.001 + f.phase) * 0.32;
          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x < -8) f.x = width + 8;
          if (f.x > width + 8) f.x = -8;

          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = f.pink ? '#f7b8cc' : '#faf7f8';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Firecracker Rockets
      const rockets = rocketsRef.current;
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rk = rockets[i];
        rk.trail.push({ x: rk.x, y: rk.y });
        if (rk.trail.length > 12) rk.trail.shift();

        rk.x += rk.vx;
        rk.y += rk.vy;
        rk.vy += 0.06; // subtle drag

        for (let t = 0; t < rk.trail.length; t++) {
          const pt = rk.trail[t];
          ctx.globalAlpha = ((t + 1) / rk.trail.length) * 0.7;
          ctx.fillStyle = rk.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#faf7f8';
        ctx.beginPath();
        ctx.arc(rk.x, rk.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (rk.y <= rk.targetY || rk.vy >= -0.8) {
          spawnBurst(rk.x, rk.y, 44);
          rockets.splice(i, 1);
        }
      }

      // 3. Burst Sparks
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += 1;
        sp.vx *= 0.968;
        sp.vy = sp.vy * 0.968 + 0.055;
        sp.x += sp.vx;
        sp.y += sp.vy;

        const pct = 1 - sp.life / sp.maxLife;
        if (pct <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = sp.twinkle && sp.life % 4 < 2 ? 0.45 : 1;
        ctx.globalAlpha = pct * flicker;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (0.5 + 0.5 * pct), 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Cursor Sparkler Doodle Trail
      const doodles = doodlesRef.current;
      for (let i = doodles.length - 1; i >= 0; i--) {
        const d = doodles[i];
        d.life += 1;
        const pct = 1 - d.life / d.maxLife;
        if (pct <= 0) {
          doodles.splice(i, 1);
          continue;
        }
        if (d.star) {
          drawStar(d.x, d.y, d.size * (1.1 - pct * 0.3), d.color, pct * 0.9);
        } else {
          ctx.globalAlpha = pct * 0.85;
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * pct, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isActive, reducedMotion, snowEnabled, spawnBurst]);

  // Interactive Sparkler Doodle pointer listener when Doodle Mode is enabled
  useEffect(() => {
    if (!isActive || !doodleMode || reducedMotion) return;

    const addTrace = (x: number, y: number) => {
      const last = lastDoodlePtRef.current;
      if (last && Math.hypot(x - last.x, y - last.y) < 7) return;
      lastDoodlePtRef.current = { x, y };
      doodlesRef.current.push({
        x,
        y,
        life: 0,
        maxLife: 46,
        color: Math.random() > 0.3 ? '#f7b8cc' : '#faf7f8',
        size: 3 + Math.random() * 4.5,
        star: Math.random() > 0.55,
      });
    };

    const onMove = (e: PointerEvent) => {
      addTrace(e.clientX, e.clientY);
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [role="button"], [role="dialog"]')) return;
      spawnBurst(e.clientX, e.clientY, 32);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [isActive, doodleMode, reducedMotion, spawnBurst]);

  if (!isActive) return null;

  const toggleMinimize = (min: boolean) => {
    setCardMinimized(min);
    sessionStorage.setItem('bs_ny_card_min', min ? '1' : '0');
  };

  return (
    <>
      {/* Full-viewport non-blocking snowfall, firecracker & doodle canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-[45] pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Hand-drawn SVG New Year Doodles (subtle editorial corner sketches) */}
      <div
        className="fixed top-20 right-[3.8125vw] z-[38] pointer-events-none hidden md:block opacity-75"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 72" fill="none" className="w-28 h-16 overflow-visible">
          {/* Hand-drawn sparkle star + looping festive streamer */}
          <motion.path
            d="M12 42 C24 14, 48 56, 62 28 C72 10, 94 42, 108 18"
            stroke="#f7b8cc"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="3 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 1.8, delay: 0.4, ease: 'easeOut' }}
          />
          <motion.path
            d="M92 8 L94.5 15 L102 17.5 L94.5 20 L92 27 L89.5 20 L82 17.5 L89.5 15 Z"
            stroke="#faf7f8"
            strokeWidth="1.2"
            strokeLinejoin="round"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '92px 17.5px' }}
          />
          <motion.path
            d="M28 14 L29.5 18.5 L34 20 L29.5 21.5 L28 26 L26.5 21.5 L22 20 L26.5 18.5 Z"
            stroke="#f7b8cc"
            strokeWidth="1.1"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2.6, delay: 0.5, repeat: Infinity }}
          />
        </svg>
      </div>

      {/* Floating Frosted Obsidian-Glass New Year Wish Card / Pill */}
      {entranceReady && (
        <div className="fixed bottom-4 left-4 sm:bottom-20 sm:left-[3.8125vw] z-[55] max-w-[calc(100vw-5.75rem)] sm:max-w-[348px]">
          <AnimatePresence mode="wait">
            {cardMinimized ? (
              <motion.button
                key="ny-pill"
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => toggleMinimize(false)}
                className="tbs-glass inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono text-[#faf7f8] hover:border-[#f7b8cc]/60 transition-colors shadow-xl"
                title="Open 2027 New Year Celebration"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#f7b8cc]" />
                <span>{isNewYear ? '2027 ✨' : 'NYE 2027'}</span>
              </motion.button>
            ) : (
              <motion.aside
                key="ny-card"
                aria-label="New Year 2027 Celebration"
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="tbs-glass rounded-2xl p-3.5 sm:p-5 space-y-2.5 sm:space-y-3.5 relative overflow-hidden"
              >
                <div className="grain-overlay absolute inset-0 opacity-40" />

                {/* Decorative hand-drawn doodle flourish inside card corner */}
                <svg
                  viewBox="0 0 90 48"
                  fill="none"
                  className="absolute -top-1 right-7 w-20 h-11 opacity-35 pointer-events-none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M8 38 C22 10, 44 36, 56 16 C64 4, 78 14, 82 26"
                    stroke="#f7b8cc"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                  />
                  <circle cx="82" cy="26" r="2" fill="#faf7f8" />
                  <circle cx="30" cy="14" r="1.5" fill="#f7b8cc" />
                </svg>

                {/* Header */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="space-y-0.5 sm:space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f7b8cc]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f7b8cc] animate-pulse" />
                      {isNewYear ? 'HAPPY NEW YEAR' : 'NEW YEAR 2027'}
                    </span>
                    <h2 className="text-sm sm:text-lg font-normal tracking-tight text-[#faf7f8]">
                      {isNewYear
                        ? 'Welcome to 2027 — Build Bold ✨'
                        : 'Wishing You a Brilliant 2027 ✨'}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleMinimize(true)}
                    aria-label="Minimize New Year greeting"
                    className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-[#918990] hover:text-[#faf7f8] hover:border-[#f7b8cc] transition-colors shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Countdown before Jan 1, or festive note */}
                {!isNewYear ? (
                  <div className="relative z-10 grid grid-cols-4 gap-1.5 text-center font-mono">
                    {[
                      { v: countdown.d, l: 'DAYS' },
                      { v: countdown.h, l: 'HRS' },
                      { v: countdown.m, l: 'MIN' },
                      { v: countdown.sec, l: 'SEC' },
                    ].map((item) => (
                      <div
                        key={item.l}
                        className="rounded-xl border border-white/10 bg-white/[0.04] py-1 sm:py-1.5"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-[#faf7f8] tabular-nums">
                          {item.v}
                        </p>
                        <p className="text-[8.5px] text-[#918990] tracking-wider">{item.l}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="relative z-10 text-xs text-[#918990] leading-relaxed">
                    Cheers to fearless engineering, clean launches &amp; new milestones together in 2027.
                  </p>
                )}

                {/* Interactive Celebration Controls */}
                <div className="relative z-10 flex flex-wrap items-center gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => launchSalute(5)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#6b122b] border border-[#f7b8cc]/35 text-[11px] font-mono text-[#faf7f8] hover:bg-[#921b3d] transition-colors"
                  >
                    <Sparkles className="w-3 h-3 text-[#f7b8cc]" /> Firecrackers
                  </button>

                  <button
                    type="button"
                    onClick={() => setDoodleMode((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono transition-colors ${
                      doodleMode
                        ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e] font-semibold'
                        : 'border-white/15 bg-white/[0.03] text-[#faf7f8]/80 hover:border-[#f7b8cc]/50'
                    }`}
                  >
                    <PenTool className="w-3 h-3" /> {doodleMode ? 'Doodling ON' : 'Doodle'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSnowEnabled((v) => !v)}
                    aria-label="Toggle snowfall"
                    title={snowEnabled ? 'Pause snowfall' : 'Resume snowfall'}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[11px] font-mono transition-colors ${
                      snowEnabled
                        ? 'border-[#f7b8cc]/35 text-[#f7b8cc] bg-white/[0.04]'
                        : 'border-white/15 text-[#918990]'
                    }`}
                  >
                    <Snowflake className="w-3 h-3" />
                  </button>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
