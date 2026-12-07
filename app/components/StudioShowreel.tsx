'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '@/lib/portfolio-data';
import { ProjectVisualCanvas } from './ProjectVisuals';
import { BrandLogo } from './TechLogos';

const REELS = [
  {
    id: 'towing',
    tag: '01 / CLOUD ROADSIDE DISPATCH',
    title: 'MiTow Platform',
    metric: 'Hyderabad Live • KYC Fleet + Upfront Fare Lock',
    project: PROJECTS[0],
  },
  {
    id: 'mobility',
    tag: '02 / AI & MOBILITY ENGINE',
    title: 'Namaste Rides',
    metric: '3+ Cities Live Dispatch • Fair Driver Routing',
    project: PROJECTS[1],
  },
  {
    id: 'webar',
    tag: '03 / SPATIAL WEBAR',
    title: 'NetrikXR Engine',
    metric: 'Browser-Native 3D • Zero App Installs',
    project: PROJECTS[2],
  },
  {
    id: 'qrmenu',
    tag: '04 / HOSPITALITY CLOUD',
    title: 'QR Code Menu',
    metric: 'Real-Time Supabase Kitchen Stream',
    project: PROJECTS[3],
  },
] as const;

/**
 * Playmaker-inspired full-width sticky clip-path cinema stage.
 * Replaces static portrait photography with an interactive real-time AI neural particle canvas
 * paired with a live animated showcase switcher.
 */
export default function StudioShowreel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const clipInset = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(0 8.5vw round 28px)', 'inset(0 0vw round 0px)']
  );

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REELS.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  // Interactive AI neural field canvas in Light Pink, Wine & White
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const mouse = { x: -999, y: -999 };

    const nodes = Array.from({ length: 46 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0008,
      vy: (Math.random() - 0.5) * 0.0008,
      r: 1.4 + Math.random() * 2.2,
      pink: Math.random() > 0.35,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing wine & blush wave
      const grad = ctx.createRadialGradient(
        width * 0.25,
        height * 0.3,
        10,
        width * 0.5,
        height * 0.5,
        width * 0.75
      );
      grad.addColorStop(0, 'rgba(146, 27, 61, 0.26)');
      grad.addColorStop(0.55, 'rgba(61, 10, 25, 0.14)');
      grad.addColorStop(1, 'rgba(11, 10, 13, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > 1) a.vx *= -1;
          if (a.y < 0 || a.y > 1) a.vy *= -1;
        }

        const ax = a.x * width;
        const ay = a.y * height;

        // Gentle pointer attraction
        const mdx = mouse.x - ax;
        const mdy = mouse.y - ay;
        const mDist = Math.hypot(mdx, mdy);
        const pullX = mDist > 0 && mDist < 170 ? ax + (mdx / mDist) * 10 : ax;
        const pullY = mDist > 0 && mDist < 170 ? ay + (mdy / mDist) * 10 : ay;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dist = Math.hypot(pullX - bx, pullY - by);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.28;
            ctx.strokeStyle = `rgba(247, 184, 204, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pullX, pullY);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.pink ? 'rgba(247, 184, 204, 0.75)' : 'rgba(250, 247, 248, 0.55)';
        ctx.beginPath();
        ctx.arc(pullX, pullY, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const current = REELS[activeIdx];

  return (
    <section ref={containerRef} className="relative z-10 py-6 sm:py-10">
      <motion.div
        style={{ clipPath: clipInset }}
        className="w-full overflow-hidden bg-[#120b11] border-y border-[var(--pm-border)] relative"
      >
        {/* Full-bleed interactive AI neural constellation backdrop */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-auto"
          aria-hidden="true"
        />
        <div className="grain-overlay absolute inset-0 opacity-50 pointer-events-none" />

        <div className="pm-container py-10 sm:py-14 lg:py-16 relative z-10 pointer-events-none">
          <div className="space-y-6">
            {/* Cinema Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pointer-events-auto">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#0b0a0d]/85 backdrop-blur-md border border-[#f7b8cc]/30 px-4 py-1.5">
                <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
                <Sparkles className="w-3.5 h-3.5 text-[#f7b8cc]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#faf7f8]">
                  AI-Creative Motion Stage
                </span>
              </div>

              <div className="flex items-center gap-2">
                {REELS.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] transition-all ${
                      activeIdx === idx
                        ? 'bg-[#f7b8cc] text-[#14090e] font-semibold shadow-lg'
                        : 'bg-[#0b0a0d]/70 border border-white/15 text-[#faf7f8]/70 hover:border-[#f7b8cc]/50'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Full-Width Animated Product Stage (Zero Static Headshot) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-auto">
              <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-[#f7b8cc]/25 h-[300px] sm:h-[390px] bg-[#0e0a0f]/90 shadow-2xl">
                <ProjectVisualCanvas type={current.project.visualType} />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0b0a0d]/85 backdrop-blur border border-white/15 font-mono text-[10px] text-[#f7b8cc]">
                  {current.tag}
                </div>
              </div>

              {/* Right AI-Creative Telemetry + CTA Panel */}
              <div className="lg:col-span-4 rounded-2xl border border-[#f7b8cc]/20 bg-[#0b0a0d]/82 backdrop-blur-md p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7b8cc]">
                    Live System Reel
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#faf7f8]">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#918990] leading-relaxed">{current.metric}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {current.project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[11px] text-[#faf7f8]"
                    >
                      <BrandLogo brandKey={tech.replace(/\s+/g, '')} className="w-3.5 h-3.5 text-[#f7b8cc]" />
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href={`/work/${current.project.slug}`}
                    data-cursor-label="View"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] transition-colors"
                  >
                    Inspect Case Study <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
