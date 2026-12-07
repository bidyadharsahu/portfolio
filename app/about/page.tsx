'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, STACK_MATRIX, TIMELINE } from '@/lib/portfolio-data';
import { BrandLogo } from '../components/TechLogos';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 relative z-10">
      <div className="pm-container space-y-24">
        {/* Intro Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f7b8cc]">
              About // Full Technology Handyman
            </p>
            <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[1.05]">
              One engineer across{' '}
              <span className="text-[#f7b8cc]">web, cloud, Web3 &amp; AR</span>.
            </h1>
            <p className="text-base sm:text-lg text-[var(--pm-muted)] leading-relaxed max-w-2xl">
              I&apos;m Bidyadhar Sahu — a Computer Science engineer from Berhampur, Odisha,
              building production software across Next.js, AWS, Azure, Solidity smart contracts,
              and browser-native WebAR. Previously Technical Lead at NIST Cloud Computing Club,
              I partner directly with founders to ship clean, durable products fast.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--pm-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#f7b8cc]" /> {PROFILE.location}
              </span>
              <span>•</span>
              <span>300+ Problems Solved (CodeChef / LeetCode)</span>
              <span>•</span>
              <span>10+ Cloud Workshops Organized</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] transition-colors"
              >
                <Download className="w-4 h-4" /> Download Resume PDF
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[var(--pm-border)] text-sm font-medium hover:border-[#f7b8cc] transition-colors"
              >
                <BrandLogo brandKey="github" className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[var(--pm-border)] text-sm font-medium hover:border-[#f7b8cc] transition-colors"
              >
                <BrandLogo brandKey="linkedin" className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative rounded-3xl overflow-hidden border border-[#f7b8cc]/30 bg-[#2d0b17] w-full max-w-[380px] aspect-[4/4.6] shadow-2xl">
              <Image
                src="/self.png"
                alt="Bidyadhar Sahu portrait"
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover object-top"
                priority
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(61,10,25,0.18) 0%, transparent 45%, rgba(11,10,13,0.92) 100%)',
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#f7b8cc]">
                    NIST University • CSE
                  </p>
                  <p className="text-lg font-medium text-[#faf7f8]">Bidyadhar Sahu</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] font-mono text-[10px] font-bold">
                  AVAILABLE
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Matrix */}
        <section className="space-y-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">
              Tools &amp; Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">
              Every layer handled in-house.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {STACK_MATRIX.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 space-y-4"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#f7b8cc]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-[var(--pm-border)] text-xs font-medium"
                    >
                      <BrandLogo
                        brandKey={item.toLowerCase().replace(/\s+/g, '')}
                        className="w-3.5 h-3.5 text-[#f7b8cc]"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="space-y-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">Journey</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">
              Experience &amp; Leadership.
            </h2>
          </div>

          <div className="space-y-4">
            {TIMELINE.map((entry) => (
              <div
                key={entry.year + entry.title}
                className="rounded-2xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-8"
              >
                <div className="font-mono text-sm text-[#f7b8cc]">{entry.year}</div>
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight">{entry.title}</h3>
                    <p className="text-sm text-[var(--pm-muted)]">{entry.org}</p>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--pm-muted)] leading-relaxed max-w-3xl">
                    {entry.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#6b122b]/35 border border-[#f7b8cc]/20 font-mono text-[11px] text-[#faf7f8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Certifications */}
        <section id="certifications" className="space-y-10 scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">
                Verified Credentials
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">
                Cloud, AI, Security &amp; Web3 Certifications.
              </h2>
            </div>
            <Link href="/book" className="pm-outline-btn" data-cursor-label="Book">
              <span>Work together</span>
              <ArrowRight className="w-4 h-4 pm-btn-arrow" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 flex items-center justify-between gap-4 hover:border-[#f7b8cc]/50 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#6b122b]/40 border border-[#f7b8cc]/25 flex items-center justify-center text-[#f7b8cc] shrink-0">
                    <BrandLogo brandKey={cert.brandKey} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#f7b8cc]">
                      {cert.issuer} • {cert.date} • {cert.highlight}
                    </p>
                    <h3 className="text-base sm:text-lg font-medium leading-snug">{cert.title}</h3>
                  </div>
                </div>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[var(--pm-border)] text-xs font-mono shrink-0 hover:bg-[#f7b8cc] hover:text-[#14090e] hover:border-[#f7b8cc] transition-colors"
                  >
                    Verify <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
