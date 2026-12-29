'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { GripHorizontal, PenTool, Snowflake, Sparkles, X } from 'lucide-react';
import { triggerFirecrackers, useNewYearFestival } from '@/lib/new-year';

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

export default function NewYearCelebration() {
  const { active: isActive, isNewYear, countdown } = useNewYearFestival();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragBoundsRef = useRef<HTMLDivElement>(null);
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const rocketsRef = useRef<Rocket[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const doodlesRef = useRef<DoodleNode[]>([]);
  const lastDoodlePtRef = useRef<{ x: number; y: number } | null>(null);

  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);

  const [snowEnabled, setSnowEnabled] = useState(true);
  const [scrolledPast, setScrolledPast] = useState(false);
  const [manuallyDismissed, setManuallyDismissed] = useState(false);
  const [entranceReady, setEntranceReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDraggingCard, setIsDraggingCard] = useState(false);

  const clampCardToBounds = useCallback(() => {
    const boundsEl = dragBoundsRef.current;
    const cardEl = cardWrapperRef.current;
    if (!boundsEl || !cardEl) return;

    const bounds = boundsEl.getBoundingClientRect();
    const rect = cardEl.getBoundingClientRect();
    let dx = 0;
    let dy = 0;

    if (rect.left < bounds.left) dx = bounds.left - rect.left;
    else if (rect.right > bounds.right) dx = bounds.right - rect.right;

    if (rect.top < bounds.top) dy = bounds.top - rect.top;
    else if (rect.bottom > bounds.bottom) dy = bounds.bottom - rect.bottom;

    if (dx !== 0) cardX.set(cardX.get() + dx);
    if (dy !== 0) cardY.set(cardY.get() + dy);
  }, [cardX, cardY]);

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
      }, i * 260);
    }
  }, []);

  // Scroll sync (card vanishes on scroll so Header countdown takes over smoothly) & reduced motion
  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const onScroll = () => {
      setScrolledPast(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', clampCardToBounds);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', clampCardToBounds);
    };
  }, [clampCardToBounds]);

  // Listen to global Firecrackers trigger (from either bottom card or scrolled Header dock)
  useEffect(() => {
    if (!isActive || reducedMotion) return;

    const onFirecrackers = (e: Event) => {
      const detail = (e as CustomEvent<{ salvos?: number }>).detail;
      launchSalute(detail?.salvos ?? 5);
    };
    window.addEventListener('bs:firecrackers', onFirecrackers);
    return () => window.removeEventListener('bs:firecrackers', onFirecrackers);
  }, [isActive, reducedMotion, launchSalute]);

  // Opening firecracker salute after Preloader + subtle periodic ambient sky rockets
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

    const checkTimer = setTimeout(() => {
      if (!document.querySelector('[aria-label="Loading portfolio"]')) {
        triggerOpening();
      }
    }, 350);

    const maxTimer = setTimeout(triggerOpening, 3400);

    // Gentle periodic ambient firecracker rocket so celebration stays lively cleanly
    const ambientTimer = !reducedMotion
      ? setInterval(() => {
          if (document.visibilityState === 'visible') {
            launchSalute(1);
          }
        }, 12000)
      : null;

    return () => {
      window.removeEventListener('bs:preloader-done', onPreloaderDone);
      clearTimeout(checkTimer);
      clearTimeout(maxTimer);
      if (ambientTimer) clearInterval(ambientTimer);
    };
  }, [isActive, reducedMotion, launchSalute]);

  // Ambient snowfall + firecracker physics + mandatory always-on sparkler doodle trail canvas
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

      const rockets = rocketsRef.current;
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rk = rockets[i];
        rk.trail.push({ x: rk.x, y: rk.y });
        if (rk.trail.length > 12) rk.trail.shift();

        rk.x += rk.vx;
        rk.y += rk.vy;
        rk.vy += 0.06;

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

  // Always-on mandatory sparkler doodle trail & background click firecracker burst
  useEffect(() => {
    if (!isActive || reducedMotion) return;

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
      if (
        target?.closest(
          'a, button, input, textarea, [role="button"], [role="dialog"], [data-ny-card="true"]'
        )
      ) {
        return;
      }
      spawnBurst(e.clientX, e.clientY, 34);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [isActive, reducedMotion, spawnBurst]);

  const showFloatingCard = isActive && entranceReady && !scrolledPast && !manuallyDismissed;

  useEffect(() => {
    if (!showFloatingCard) return;
    const raf = requestAnimationFrame(clampCardToBounds);
    return () => cancelAnimationFrame(raf);
  }, [showFloatingCard, clampCardToBounds]);

  if (!isActive) return null;

  return (
    <>
      {/* Full-viewport non-blocking snowfall, firecracker & always-on doodle canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-[45] pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Atmospheric Background Hand-Drawn Doodles (Santa Claus, Snowman & Stars — strictly editorial Blush Pink & White) */}
      {/* 1. Upper-Right Background: Hand-Drawn Santa Claus Sketch Doodle + Sparkle Swirl */}
      <motion.div
        className="fixed top-20 right-4 sm:right-[3.8125vw] z-[25] pointer-events-none opacity-40 sm:opacity-55"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 110 96" fill="none" className="w-16 h-14 sm:w-24 sm:h-20 overflow-visible">
          {/* Twinkle ribbon */}
          <motion.path
            d="M8 24 C22 8, 38 30, 50 14"
            stroke="#f7b8cc"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
          {/* Minimalist Line-Art Santa Claus Face & Slouch Cap */}
          <motion.path
            d="M52 38 C52 24, 66 14, 82 14 C88 14, 94 20, 96 28 L88 32"
            stroke="#f7b8cc"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.2 }}
          />
          {/* Hat pom-pom */}
          <circle cx="96" cy="30" r="3.8" stroke="#faf7f8" strokeWidth="1.35" />
          {/* Hat brim */}
          <rect x="49" y="37" width="38" height="8" rx="4" stroke="#faf7f8" strokeWidth="1.35" />
          {/* Santa winking eyes & rosy nose */}
          <path d="M60 51 Q63 48 66 51" stroke="#faf7f8" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M72 51 Q75 48 78 51" stroke="#faf7f8" strokeWidth="1.25" strokeLinecap="round" />
          <circle cx="69" cy="56" r="2.2" stroke="#f7b8cc" strokeWidth="1.35" />
          {/* Swirl mustache & fluffy beard doodle */}
          <path
            d="M69 59 C63 59, 57 63, 55 60 M69 59 C75 59, 81 63, 83 60"
            stroke="#faf7f8"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <motion.path
            d="M50 54 C48 68, 56 86, 69 86 C82 86, 90 68, 88 54"
            stroke="#faf7f8"
            strokeWidth="1.35"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.35 }}
          />
          {/* Floating Sparkle Star */}
          <motion.path
            d="M20 8 L22 13 L27 15 L22 17 L20 22 L18 17 L13 15 L18 13 Z"
            stroke="#faf7f8"
            strokeWidth="1.15"
            animate={{ opacity: [0.35, 0.95, 0.35] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          />
        </svg>
      </motion.div>

      {/* 2. Lower-Right Background: Hand-Drawn Snowman Sketch Doodle */}
      <motion.div
        className="fixed bottom-20 right-4 sm:bottom-24 sm:right-[4.6vw] z-[25] pointer-events-none opacity-38 sm:opacity-50"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, 4, 0], rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 96 112" fill="none" className="w-14 h-16 sm:w-20 sm:h-24 overflow-visible">
          {/* Top Hat */}
          <path d="M35 20 H61 M40 20 V8 H56 V20" stroke="#f7b8cc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Snowman Head & Torso */}
          <circle cx="48" cy="34" r="12" stroke="#faf7f8" strokeWidth="1.4" />
          <motion.circle
            cx="48"
            cy="67"
            r="20"
            stroke="#faf7f8"
            strokeWidth="1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />
          {/* Eyes & Carrot Nose */}
          <circle cx="44" cy="32" r="1.2" fill="#faf7f8" />
          <circle cx="52" cy="32" r="1.2" fill="#faf7f8" />
          <path d="M48 35 L58 37 L48 39 Z" stroke="#f7b8cc" strokeWidth="1.2" strokeLinejoin="round" />
          {/* Blush-Pink Scarf */}
          <path d="M36 45 C44 48, 52 48, 60 45 M54 46 L59 58" stroke="#f7b8cc" strokeWidth="1.6" strokeLinecap="round" />
          {/* Stick Arms */}
          <path d="M29 61 L12 51 M18 55 L14 48 M67 61 L84 51 M78 55 L82 48" stroke="#faf7f8" strokeWidth="1.25" strokeLinecap="round" />
          {/* Cozy Buttons */}
          <circle cx="48" cy="60" r="1.4" fill="#f7b8cc" />
          <circle cx="48" cy="69" r="1.4" fill="#f7b8cc" />
          <circle cx="48" cy="78" r="1.4" fill="#f7b8cc" />
          {/* Snow Swirl */}
          <path d="M18 96 Q48 102 78 96" stroke="#f7b8cc" strokeWidth="1.15" strokeLinecap="round" strokeDasharray="3 4" />
        </svg>
      </motion.div>

      {/* 3. Subtle Left-Margin Festive 2027 Swirl Doodle (Desktop Wide Gutters) */}
      <motion.div
        className="fixed top-[28%] left-[2vw] z-[25] pointer-events-none hidden xl:block opacity-35"
        aria-hidden="true"
        animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 84 84" fill="none" className="w-16 h-16 overflow-visible">
          <path
            d="M14 66 C10 40, 32 16, 54 24 C70 30, 66 56, 46 54 C30 52, 34 32, 50 36"
            stroke="#f7b8cc"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <path
            d="M64 12 L66 17 L71 19 L66 21 L64 26 L62 21 L57 19 L62 17 Z"
            stroke="#faf7f8"
            strokeWidth="1.15"
          />
        </svg>
      </motion.div>

      {/* Floating Movable Frosted Obsidian-Glass New Year Wish Card (Visible at Top, Auto-Disappears on Scroll into Navbar) */}
      <div
        ref={dragBoundsRef}
        className="fixed top-[72px] sm:top-[84px] right-3 bottom-3 left-3 sm:right-4 sm:bottom-4 sm:left-4 z-[55] pointer-events-none"
      >
        <AnimatePresence>
          {showFloatingCard && (
            <motion.div
              key="ny-card"
              ref={cardWrapperRef}
              drag
              dragConstraints={dragBoundsRef}
              dragElastic={0.08}
              dragMomentum={false}
              whileDrag={{ scale: 1.02 }}
              onDragStart={() => setIsDraggingCard(true)}
              onDragEnd={() => {
                setIsDraggingCard(false);
                clampCardToBounds();
              }}
              style={{ x: cardX, y: cardY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto absolute bottom-1 left-1 sm:bottom-16 sm:left-[max(0px,calc(3.8125vw-1rem))] w-[min(348px,calc(100vw-5.75rem))] sm:w-[348px] touch-none select-none cursor-grab active:cursor-grabbing"
            >
              <motion.aside
                aria-label="New Year 2027 Celebration"
                data-ny-card="true"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -16, scale: 0.96, filter: 'blur(6px)' }
                }
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className={`group tbs-glass rounded-2xl p-3.5 sm:p-5 space-y-2.5 sm:space-y-3.5 relative overflow-hidden transition-[border-color,box-shadow] duration-200 ${
                  isDraggingCard
                    ? 'border-[#f7b8cc]/55 shadow-[0_22px_50px_rgba(20,9,14,0.7),0_0_24px_rgba(247,184,204,0.2)]'
                    : ''
                }`}
              >
                <div className="grain-overlay absolute inset-0 opacity-40" />

                {/* Top pill drag handle */}
                <div
                  className="relative z-10 flex justify-center -mt-1.5 mb-0.5 pointer-events-none"
                  aria-hidden="true"
                >
                  <span
                    className={`h-1 w-9 rounded-full transition-colors duration-200 ${
                      isDraggingCard
                        ? 'bg-[#f7b8cc]/85'
                        : 'bg-white/20 group-hover:bg-[#f7b8cc]/55'
                    }`}
                  />
                </div>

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
                      <GripHorizontal
                        className="w-3 h-3 text-[#f7b8cc]/60 group-hover:text-[#f7b8cc] transition-colors"
                        aria-hidden="true"
                      />
                    </span>
                    <h2 className="text-sm sm:text-lg font-normal tracking-tight text-[#faf7f8]">
                      {isNewYear
                        ? 'Welcome to 2027 — Build Bold ✨'
                        : 'Wishing You a Brilliant 2027 ✨'}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setManuallyDismissed(true)}
                    aria-label="Hide New Year greeting card"
                    className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-[#918990] hover:text-[#faf7f8] hover:border-[#f7b8cc] transition-colors shrink-0 cursor-pointer"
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

                {/* Controls: Firecrackers launcher + Always-On Doodling indicator + Snow toggle */}
                <div className="relative z-10 flex flex-wrap items-center gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => triggerFirecrackers(5)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#6b122b] border border-[#f7b8cc]/35 text-[11px] font-mono text-[#faf7f8] hover:bg-[#921b3d] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-[#f7b8cc]" /> Firecrackers
                  </button>

                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f7b8cc] border border-[#f7b8cc] text-[#14090e] text-[11px] font-mono font-semibold"
                    title="Cursor sparkler doodles are always active"
                  >
                    <PenTool className="w-3 h-3" /> Doodling ON
                  </span>

                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setSnowEnabled((v) => !v)}
                    aria-label="Toggle snowfall"
                    title={snowEnabled ? 'Pause snowfall' : 'Resume snowfall'}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[11px] font-mono transition-colors cursor-pointer ${
                      snowEnabled
                        ? 'border-[#f7b8cc]/35 text-[#f7b8cc] bg-white/[0.04]'
                        : 'border-white/15 text-[#918990]'
                    }`}
                  >
                    <Snowflake className="w-3 h-3" />
                  </button>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
