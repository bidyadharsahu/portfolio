'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '@/lib/portfolio-data';
import { ProjectVisualCanvas } from './ProjectVisuals';
import { BrandLogo } from './TechLogos';

const REELS = [
  {
    id: 'mobility',
    tag: '01 / FULL-STACK MOBILITY',
    title: 'Namaste Rides',
    metric: '3+ Cities Live Dispatch',
    project: PROJECTS[0],
  },
  {
    id: 'webar',
    tag: '02 / SPATIAL WEBAR',
    title: 'NetrikXR Engine',
    metric: 'Browser 3D • Zero App Install',
    project: PROJECTS[1],
  },
  {
    id: 'qrmenu',
    tag: '03 / HOSPITALITY CLOUD',
    title: 'QR Code Menu',
    metric: 'Live Supabase Order Stream',
    project: PROJECTS[2],
  },
  {
    id: 'blockchain',
    tag: '04 / WEB3 ESCROW',
    title: 'Chainlink Carpool',
    metric: 'Solidity + Oracle Verified',
    project: PROJECTS[3],
  },
] as const;

/**
 * Playmaker Studio scroll-scrubbed clip-path showreel stage.
 * Expands smoothly from gutter-inset to full-bleed width on scroll.
 */
export default function StudioShowreel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const clipInset = useTransform(scrollYProgress, [0, 1], ['inset(0 8.5vw round 28px)', 'inset(0 0vw round 0px)']);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REELS.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const current = REELS[activeIdx];

  return (
    <section ref={containerRef} className="relative z-10 py-6 sm:py-10">
      <motion.div
        style={{ clipPath: clipInset }}
        className="w-full overflow-hidden bg-[#1a0d14] border-y border-[var(--pm-border)]"
      >
        <div className="pm-container py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Editorial Studio Portrait Card */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#f7b8cc]/25 bg-[#2d0b17] aspect-[4/4.3] max-w-[390px] w-full mx-auto lg:mx-0 shadow-2xl group">
                {/* Real portrait styled with wine-pink studio grading */}
                <Image
                  src="/self.png"
                  alt="Bidyadhar Sahu"
                  fill
                  sizes="(max-width: 768px) 100vw, 390px"
                  className="object-cover object-top scale-[1.03] saturate-[0.78] contrast-[1.08] group-hover:scale-[1.06] transition-transform duration-700"
                  priority
                />
                {/* Wine editorial edge blend so photo integrates into dark-wine/pink design */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 35%, transparent 32%, rgba(61,10,25,0.45) 85%), linear-gradient(180deg, rgba(61,10,25,0.28) 0%, rgba(11,10,13,0.08) 45%, rgba(20,9,14,0.94) 100%)',
                  }}
                />
                <div className="grain-overlay absolute inset-0 opacity-60" />

                {/* Top live availability pill */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#0b0a0d]/85 backdrop-blur-md border border-[#f7b8cc]/30 px-3.5 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#faf7f8]">
                    Open for Builds • 2026
                  </span>
                </div>

                {/* Bottom card identity */}
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#f7b8cc]">
                      Full Technology Handyman
                    </p>
                    <p className="text-xl font-semibold text-[#faf7f8] tracking-tight mt-0.5">
                      Bidyadhar Sahu
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5">
                    {['aws', 'azure', 'oracle', 'solidity'].map((b) => (
                      <span
                        key={b}
                        className="w-7 h-7 rounded-full bg-[#f7b8cc]/15 border border-[#f7b8cc]/30 flex items-center justify-center text-[#f7b8cc]"
                      >
                        <BrandLogo brandKey={b} className="w-3.5 h-3.5" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Live Product Reel Stage */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Live Motion Showreel</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {REELS.map((reel, idx) => (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`px-3 py-1 rounded-full font-mono text-[11px] transition-all ${
                        activeIdx === idx
                          ? 'bg-[#f7b8cc] text-[#14090e] font-semibold'
                          : 'border border-white/15 text-[#faf7f8]/70 hover:border-[#f7b8cc]/50'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active animated project canvas */}
              <div className="relative rounded-2xl overflow-hidden border border-[#f7b8cc]/25 h-[290px] sm:h-[340px] shadow-2xl">
                <ProjectVisualCanvas type={current.project.visualType} />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0b0a0d]/80 backdrop-blur border border-white/15 font-mono text-[10px] text-[#f7b8cc]">
                  {current.tag}
                </div>
              </div>

              {/* Reel meta bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div>
                  <h3 className="text-2xl font-medium tracking-tight text-[#faf7f8]">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#cbc4c9]">{current.metric}</p>
                </div>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] transition-colors"
                >
                  Inspect Work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
