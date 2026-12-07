'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import { BidyadharMonogram, BrandLogo } from './TechLogos';

/**
 * The Butchery Studio (.tbs-id-card) inspired frosted glass identity card
 * integrating Bidyadhar's styled avatar portrait with dark-wine & light-pink glassmorphism.
 */
export default function IdentityGlassCard({
  actionHref = '/about',
  actionLabel = 'View Profile',
  external = false,
}: {
  actionHref?: string;
  actionLabel?: string;
  external?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)', y: 20 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="tbs-glass relative w-full max-w-[520px] mx-auto rounded-[18px] px-6 sm:px-7 pt-5 pb-3.5 text-left overflow-hidden"
    >
      <div className="grain-overlay absolute inset-0 opacity-45" />

      {/* Top header row (Logo + studio handle) */}
      <div className="relative z-10 flex items-center justify-between gap-3 pb-3.5 border-b border-white/15">
        <div className="flex items-center gap-2 text-[#faf7f8]">
          <BidyadharMonogram className="w-7 h-5" dotColor="#f7b8cc" />
          <span className="font-mono text-xs font-semibold tracking-tight">
            BS<sup className="text-[9px] text-[#f7b8cc] ml-0.5">®</sup>
          </span>
        </div>
        <span className="font-mono text-[11px] tracking-[0.06em] text-[#918990]">
          bidyadhar.me®
        </span>
      </div>

      {/* Center person block — Stylized Avatar Portrait + Identity */}
      <div className="relative z-10 py-7 flex flex-col items-center text-center gap-4">
        <div className="relative w-28 h-28 sm:w-[120px] sm:h-[120px] rounded-full p-1 bg-gradient-to-br from-[#f7b8cc] via-[#6b122b] to-[#1a0d14] shadow-[0_0_32px_rgba(247,184,204,0.22)]">
          <div className="relative w-full h-full rounded-full overflow-hidden bg-[#1a0d14]">
            <Image
              src="/self.png"
              alt="Bidyadhar Sahu"
              fill
              sizes="120px"
              className="object-cover object-top scale-[1.06] contrast-[1.08] saturate-[0.72]"
              priority
            />
            {/* Wine-obsidian vignette blend so portrait harmonizes seamlessly with dark glass */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, transparent 42%, rgba(61,10,25,0.58) 85%, rgba(11,10,13,0.85) 100%)',
              }}
            />
          </div>
          <span
            className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#f7b8cc] border-[2.5px] border-[#140e16]"
            title="Available for projects"
          />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-2xl sm:text-[26px] font-normal tracking-[-0.03em] leading-[1.1] text-[#faf7f8]">
            {PROFILE.fullName}
          </h3>
          <p className="text-xs sm:text-[13px] text-[#918990] leading-relaxed">
            AI-Creative Product Engineer
            <br />
            Cloud · Web3 · Spatial Web
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          {['aws', 'azure', 'oracle', 'solidity', 'nextjs'].map((b) => (
            <span
              key={b}
              className="w-7 h-7 rounded-full border border-[#f7b8cc]/25 bg-white/[0.04] flex items-center justify-center text-[#f7b8cc]"
            >
              <BrandLogo brandKey={b} className="w-3.5 h-3.5" />
            </span>
          ))}
        </div>
      </div>

      {/* Bottom dotted separator + Location & Action */}
      <div className="relative z-10 pt-2.5 border-t border-dotted border-[#f7b8cc]/30 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] sm:text-[11px] text-[#918990]">
          {PROFILE.location} · Remote
        </p>

        {external ? (
          <a
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f7b8cc] hover:text-[#faf7f8] transition-colors"
          >
            {actionLabel} <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f7b8cc] hover:text-[#faf7f8] transition-colors"
          >
            {actionLabel} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </motion.div>
  );
}
