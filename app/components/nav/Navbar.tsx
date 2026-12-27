'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import { triggerFirecrackers, useNewYearFestival } from '@/lib/new-year';
import { BidyadharMonogram, BrandLogo } from '../TechLogos';

const NAV_ITEMS = [
  { num: '01', label: 'Home', href: '/' },
  { num: '02', label: 'Work', href: '/work' },
  { num: '03', label: 'About', href: '/about' },
  { num: '04', label: 'Book Call', href: '/book' },
  { num: '05', label: 'Contact', href: '/contact' },
];

const MENU_PARTNER_LOGOS = [
  { key: 'aws', label: 'AWS' },
  { key: 'azure', label: 'Azure' },
  { key: 'oracle', label: 'Oracle' },
  { key: 'google', label: 'Google' },
  { key: 'chainlink', label: 'Chainlink' },
  { key: 'nextjs', label: 'Next.js' },
  { key: 'solidity', label: 'Solidity' },
  { key: 'supabase', label: 'Supabase' },
  { key: 'threejs', label: 'Three.js' },
  { key: 'docker', label: 'Docker' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastMid, setScrolledPastMid] = useState(false);
  const [scrolledPastMark, setScrolledPastMark] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const festival = useNewYearFestival();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastMid(y > 60);
      setScrolledPastMark(y > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const showHeaderCountdown = festival.active && scrolledPastMid && !menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[800] transition-all duration-300 ${
          menuOpen
            ? 'py-6 text-[#14090e]'
            : scrolledPastMark || showHeaderCountdown
            ? 'py-4 bg-[#0b0a0d]/85 backdrop-blur-xl border-b border-[var(--pm-border)] text-[#faf7f8]'
            : 'py-6 sm:py-8 pm-nav-difference'
        }`}
      >
        <div className="pm-nav-container grid grid-cols-[auto_1fr_auto] md:grid-cols-[1.15fr_1.15fr_1fr_auto] items-center md:items-start gap-3 md:gap-4">
          {/* Col 1: Geometric Flag Monogram Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 group relative h-7"
              aria-label="Bidyadhar Sahu home"
            >
              <BidyadharMonogram
                className="w-8 h-6 transition-transform duration-300 group-hover:scale-105"
                dotColor={menuOpen ? '#6b122b' : '#f7b8cc'}
              />
            </Link>
          </div>

          {/* Mobile Scrolled New Year Header Countdown (auto-disappears Jan 15, 2027) */}
          <div className="flex md:hidden justify-center min-w-0">
            <AnimatePresence>
              {showHeaderCountdown && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#f7b8cc]/30 bg-[#141117]/90 font-mono text-[10px] text-[#faf7f8] max-w-full"
                >
                  <span className="text-[#f7b8cc] font-semibold">
                    {festival.isNewYear
                      ? '2027 ✨'
                      : `${festival.countdown.d}d:${festival.countdown.h}h:${festival.countdown.m}m:${festival.countdown.sec}s`}
                  </span>
                  <button
                    type="button"
                    onClick={() => triggerFirecrackers(5)}
                    aria-label="Launch firecrackers"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#6b122b] text-[#faf7f8] hover:bg-[#921b3d] transition-colors"
                  >
                    <Sparkles className="w-2.5 h-2.5 text-[#f7b8cc]" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Col 2 + Col 3: Permanent Header Metadata (at scroll top / non-festival) OR Scrolled New Year 2027 Countdown Dock */}
          {showHeaderCountdown ? (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden md:flex md:col-span-2 items-center justify-center"
            >
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#f7b8cc]/28 bg-[#141117]/90 shadow-lg font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#f7b8cc] uppercase tracking-[0.16em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f7b8cc] animate-pulse" />
                  {festival.isNewYear ? 'HAPPY NEW YEAR 2027' : '2027'}
                </span>

                {!festival.isNewYear && (
                  <span className="text-[#faf7f8] font-semibold tabular-nums tracking-wider">
                    {festival.countdown.d}d : {festival.countdown.h}h : {festival.countdown.m}m :{' '}
                    {festival.countdown.sec}s
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => triggerFirecrackers(5)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6b122b] border border-[#f7b8cc]/30 text-[10px] text-[#faf7f8] hover:bg-[#921b3d] transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-[#f7b8cc]" /> Firecrackers
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Col 2: Playmaker center-left positioning */}
              <div
                className={`hidden md:block text-[11px] leading-[1.4] font-light tracking-[-0.01em] max-w-[200px] transition-opacity duration-300 ${
                  scrolledPastMid && !menuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                AI-Creative, Cloud, Web3
                <br />
                &amp; Spatial Product Studio
              </div>

              {/* Col 3: Playmaker center-right direct contact */}
              <div
                className={`hidden lg:flex flex-col text-[11px] leading-[1.4] font-light transition-opacity duration-300 ${
                  scrolledPastMid && !menuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:opacity-65 transition-opacity truncate max-w-[240px]"
                >
                  {PROFILE.email}
                </a>
                <a href={PROFILE.phoneHref} className="hover:opacity-65 transition-opacity mt-0.5">
                  {PROFILE.phone}
                </a>
              </div>
            </>
          )}

          {/* Col 4: Playmaker 3-line / Circle-X toggle */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="relative w-8 h-7 flex items-center justify-center group"
            >
              {menuOpen ? (
                <svg viewBox="0 0 44 36" fill="none" className="w-9 h-7">
                  <circle cx="17" cy="18" r="10.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M23 9L39 27M39 9L23 27" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              ) : (
                <span className="flex flex-col gap-[6px] w-8">
                  <span className="block h-[1.75px] w-full bg-current transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="block h-[1.75px] w-full bg-current" />
                  <span className="block h-[1.75px] w-full bg-current transition-transform duration-300 group-hover:-translate-x-1" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Playmaker Fullscreen Light Pink Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[750] bg-[#f7b8cc] text-[#14090e] flex flex-col justify-between pt-28 pb-8 overflow-hidden"
          >
            <div className="pm-nav-container flex-1 flex items-center py-4 overflow-y-auto">
              <div className="w-full grid grid-cols-1 lg:grid-cols-[0.42fr_0.58fr] gap-10 lg:gap-6 items-start">
                {/* Left aligned metadata column */}
                <div className="order-2 lg:order-1 space-y-7 text-sm font-light lg:pl-[28%]">
                  <div className="flex flex-col gap-1">
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#6b122b] transition-colors w-fit"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#6b122b] transition-colors w-fit"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#6b122b] transition-colors w-fit"
                    >
                      Resume PDF
                    </a>
                  </div>

                  <div className="leading-snug text-[#14090e]/85">
                    <p>{PROFILE.location}</p>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-[#6b122b] transition-colors w-fit"
                    >
                      {PROFILE.email}
                    </a>
                    <a href={PROFILE.phoneHref} className="hover:text-[#6b122b] transition-colors w-fit">
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                {/* Right massive numbered links with Playmaker sibling-dim hover */}
                <nav className="order-1 lg:order-2 flex flex-col" aria-label="Primary menu">
                  {NAV_ITEMS.map((item, idx) => {
                    const active = pathname === item.href;
                    const dimmed = hoveredIdx !== null && hoveredIdx !== idx;
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.16 + idx * 0.055, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className={`group flex items-start gap-5 sm:gap-9 py-1 transition-opacity duration-300 ${
                            dimmed ? 'opacity-30' : 'opacity-100'
                          }`}
                        >
                          <span className="font-mono text-[10px] pt-2.5 sm:pt-3 text-[#6b122b] font-medium">
                            {item.num}
                          </span>
                          <span
                            className={`text-[12.5vw] sm:text-[4.6rem] lg:text-[5rem] leading-[0.98] tracking-[-0.02em] font-normal transition-transform duration-300 group-hover:translate-x-2.5 group-hover:text-[#6b122b] ${
                              active ? 'text-[#6b122b]' : ''
                            }`}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Bottom Playmaker infinite partner/tech logo marquee */}
            <div className="pt-5 border-t border-[#14090e]/15 overflow-hidden">
              <div className="flex w-max gap-12 animate-marquee opacity-65">
                {[...MENU_PARTNER_LOGOS, ...MENU_PARTNER_LOGOS, ...MENU_PARTNER_LOGOS].map(
                  (item, idx) => (
                    <div key={`${item.key}-${idx}`} className="flex items-center gap-2.5 text-[#3d0a19] shrink-0">
                      <BrandLogo brandKey={item.key} className="w-5 h-5" />
                      <span className="font-mono text-[11px] uppercase tracking-wider font-medium">
                        {item.label}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
