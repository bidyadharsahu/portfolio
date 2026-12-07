'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PROFILE } from '@/lib/portfolio-data';
import QuickBookModal from './QuickBookModal';

/**
 * Playmaker Studio perimeter furniture:
 * - Fixed right rotated vertical social rail (GitHub · LinkedIn · Resume)
 * - Fixed right scroll progress line
 * - Fixed bottom-left bobbing downward scroll arrow (steps aside at footer)
 * - Fixed bottom-right Playmaker circular Light Pink icon opening the live Quick Book Modal
 */
export default function PerimeterChrome() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const thumbTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const [atBottom, setAtBottom] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 240;
      setAtBottom(nearEnd);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollDownStep = () => {
    window.scrollBy({ top: window.innerHeight * 0.88, behavior: 'smooth' });
  };

  return (
    <>
      {/* Right rotated vertical social rail (Playmaker) */}
      <aside
        className="fixed right-[3.8125vw] top-1/2 -translate-y-1/2 z-[40] hidden xl:flex flex-col items-center gap-8 mix-blend-difference text-[#faf7f8]"
        aria-label="Social rail"
      >
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-light tracking-wide [writing-mode:vertical-rl] opacity-65 hover:opacity-100 hover:text-[#f7b8cc] transition-all"
        >
          GitHub.
        </a>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-light tracking-wide [writing-mode:vertical-rl] opacity-65 hover:opacity-100 hover:text-[#f7b8cc] transition-all"
        >
          LinkedIn.
        </a>
        <a
          href={PROFILE.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-light tracking-wide [writing-mode:vertical-rl] opacity-65 hover:opacity-100 hover:text-[#f7b8cc] transition-all"
        >
          Resume.
        </a>
      </aside>

      {/* Vertical scroll progress line */}
      <div
        className="fixed right-2.5 sm:right-3.5 top-24 bottom-24 w-[2px] bg-white/10 rounded-full z-[40] hidden md:block pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-full origin-top rounded-full bg-gradient-to-b from-[#6b122b] via-[#921b3d] to-[#f7b8cc] h-full"
          style={{ scaleY: smoothProgress }}
        />
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#faf7f8] border-2 border-[#f7b8cc] shadow-[0_0_10px_rgba(247,184,204,0.8)]"
          style={{ top: thumbTop }}
        />
      </div>

      {/* Bottom-left Playmaker bobbing downward arrow */}
      <motion.button
        type="button"
        onClick={scrollDownStep}
        aria-label="Scroll down"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className={`fixed bottom-8 left-[3.8125vw] z-[40] hidden sm:flex items-center justify-center w-8 h-8 mix-blend-difference text-[#faf7f8] transition-opacity duration-300 ${
          atBottom ? 'opacity-0 pointer-events-none' : 'opacity-85 hover:opacity-100'
        }`}
      >
        <svg viewBox="0 0 12 24" fill="none" className="w-3.5 h-6" aria-hidden="true">
          <line x1="6" y1="0" x2="6" y2="22" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M1.25 17L6 22.25L10.75 17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.button>

      {/* Bottom-right Playmaker circular CTA -> Live Book a Call Modal */}
      <button
        type="button"
        onClick={() => setBookOpen(true)}
        data-cursor-label="Book"
        aria-label="Book a quick strategy call"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-[3.8125vw] z-[60] w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#f7b8cc] text-[#14090e] shadow-[0_12px_32px_rgba(107,18,43,0.45)] border border-[#faf7f8]/30 flex items-center justify-center hover:scale-110 hover:bg-[#faf7f8] transition-all duration-300 group"
      >
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
          <path
            d="M10 2.75c-4.28 0-7.25 2.86-7.25 6.3 0 1.77.8 3.35 2.1 4.49L4 17.25l3.92-1.6c.67.16 1.37.25 2.08.25 4.28 0 7.25-2.86 7.25-6.3S14.28 2.75 10 2.75Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="6.9" cy="9.1" r="0.85" fill="currentColor" />
          <circle cx="10" cy="9.1" r="0.85" fill="currentColor" />
          <circle cx="13.1" cy="9.1" r="0.85" fill="currentColor" />
        </svg>
      </button>

      <QuickBookModal open={bookOpen} onClose={() => setBookOpen(false)} />
    </>
  );
}
