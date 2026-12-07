'use client';

import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import { BidyadharMonogram, BrandLogo } from './TechLogos';

const FOOTER_PARTNERS = [
  { key: 'aws', name: 'AWS' },
  { key: 'azure', name: 'Microsoft Azure' },
  { key: 'oracle', name: 'Oracle Cloud' },
  { key: 'google', name: 'Google' },
  { key: 'isc2', name: 'ISC2' },
  { key: 'chainlink', name: 'Chainlink' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--pm-border)] bg-[var(--pm-bg)] pt-20 pb-12">
      {/* Playmaker left vertical EST rail */}
      <div
        className="hidden xl:block absolute top-20 left-[3.8125vw] [writing-mode:vertical-rl] font-mono text-[11px] font-light tracking-wider text-[var(--pm-muted)] opacity-60"
        aria-hidden="true"
      >
        {PROFILE.established}
      </div>

      <div className="pm-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--pm-border)]">
          {/* Brand + Headline + Big Playmaker Contact Links */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <BidyadharMonogram className="w-8 h-7 text-[var(--pm-text)]" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--pm-muted)]">
                Contact Us
              </span>
            </div>

            <div className="flex flex-col items-start gap-2 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="pm-underline-link text-2xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.14] hover:text-[#f7b8cc] transition-colors break-all"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="pm-underline-link text-xl sm:text-3xl font-light tracking-[-0.01em] text-[var(--pm-muted)] hover:text-[#f7b8cc] transition-colors"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>

          {/* Navigation Columns (Playmaker footer layout) */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)]">
              Studio
            </p>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <Link href="/" className="pm-underline-link hover:text-[#f7b8cc] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="pm-underline-link hover:text-[#f7b8cc] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="pm-underline-link hover:text-[#f7b8cc] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/book" className="pm-underline-link hover:text-[#f7b8cc] transition-colors">
                  Book Call
                </Link>
              </li>
              <li>
                <Link href="/contact" className="pm-underline-link hover:text-[#f7b8cc] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)]">
              Channels
            </p>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-underline-link inline-flex items-center gap-1 hover:text-[#f7b8cc] transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5 inline" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-underline-link inline-flex items-center gap-1 hover:text-[#f7b8cc] transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5 inline" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-underline-link inline-flex items-center gap-1 hover:text-[#f7b8cc] transition-colors"
                >
                  Resume PDF <ArrowUpRight className="w-3.5 h-3.5 inline" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)]">
              Location
            </p>
            <address className="not-italic text-sm leading-relaxed font-light text-[var(--pm-muted)]">
              NIST University Campus,
              <br />
              Berhampur, Odisha
              <br />
              761008, India
            </address>
          </div>
        </div>

        {/* Playmaker Certified Ecosystem Logos Strip */}
        <div className="py-10 border-b border-[var(--pm-border)] space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)]">
            Verified Cloud &amp; Web3 Credentials
          </p>
          <div className="flex flex-wrap items-center justify-between gap-6">
            {FOOTER_PARTNERS.map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-2.5 opacity-45 hover:opacity-100 hover:text-[#f7b8cc] transition-all"
              >
                <BrandLogo brandKey={item.key} className="w-5 h-5" />
                <span className="font-mono text-xs tracking-wide">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[var(--pm-muted)]">
          <p>© 2022 – {new Date().getFullYear()} Bidyadhar Sahu. Full-Technology Handyman.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 uppercase tracking-wider hover:text-[#f7b8cc] transition-colors"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
