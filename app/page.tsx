'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Calendar, CheckCircle2, Layers } from 'lucide-react';
import {
  CAPABILITIES,
  CERTIFICATIONS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  TECH_MARQUEE_ROW_1,
  TECH_MARQUEE_ROW_2,
} from '@/lib/portfolio-data';
import type { ProjectItem } from '@/lib/types';
import { BrandLogo, BuilderScript, PlaymakerArrow } from './components/TechLogos';
import { ProjectVisualCanvas } from './components/ProjectVisuals';
import ProjectModal from './components/ProjectModal';
import KineticWordmark from './components/KineticWordmark';
import PlaymakerIntro from './components/PlaymakerIntro';
import IdentityGlassCard from './components/IdentityGlassCard';

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredCapability, setHoveredCapability] = useState(CAPABILITIES[0]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const highlightCerts = CERTIFICATIONS.slice(0, 4);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMob = window.matchMedia('(max-width: 767px)').matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Playmaker work cards: subtle scale + focus scrub on desktop, clean fade-up on mobile
      const workCards = gsap.utils.toArray<HTMLElement>('.pm-work-card');
      workCards.forEach((card) => {
        if (isMob) {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: 'expo.out',
              scrollTrigger: { trigger: card, start: 'top 90%', once: true },
            }
          );
        } else {
          const media = card.querySelector('.pm-work-media');
          const caption = card.querySelector('.pm-work-caption');
          gsap
            .timeline({
              scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 52%', scrub: 0.55 },
            })
            .fromTo(
              media,
              { scale: 0.93, opacity: 0.42, filter: 'blur(6px)' },
              { scale: 1, opacity: 1, filter: 'blur(0px)', ease: 'power2.out', clearProps: 'filter' },
              0
            )
            .fromTo(caption, { opacity: 0.35 }, { opacity: 1, ease: 'power2.out' }, 0);
        }
      });

      // Playmaker half-space 4-panel vertical clip-path wipe + blur focus
      const hsCards = gsap.utils.toArray<HTMLElement>('.pm-halfspace-card');
      if (hsCards.length) {
        if (isMob) {
          gsap.fromTo(
            hsCards,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: 'expo.out',
              scrollTrigger: { trigger: '.pm-halfspace-grid', start: 'top 86%', once: true },
            }
          );
        } else {
          gsap.fromTo(
            hsCards,
            { clipPath: 'inset(100% 0% 0% 0%)', filter: 'blur(8px)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              filter: 'blur(0px)',
              duration: 1.15,
              stagger: 0.1,
              ease: 'expo.out',
              clearProps: 'filter,clipPath',
              scrollTrigger: { trigger: '.pm-halfspace-grid', start: 'top 85%', once: true },
            }
          );
        }
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      {/* 1. PLAYMAKER MONUMENTAL KINETIC HERO */}
      <section className="relative pt-32 sm:pt-40 pb-8 sm:pb-12">
        <div className="pm-container flex flex-col items-center text-center">
          <h1 className="sr-only">
            Bidyadhar Sahu — AI-Creative, Full-Stack, Cloud, Blockchain &amp; WebAR Engineer
          </h1>

          {/* Pointer-reactive multi-channel SVG wordmark (scaled like Playmaker) */}
          <div className="w-full max-w-[82vw] sm:max-w-[74vw] lg:max-w-[68vw] mx-auto">
            <KineticWordmark />
          </div>

          {/* Geometric stamp lockup */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6 }}
            className="mt-4 sm:mt-6"
          >
            <BuilderScript />
          </motion.div>

          {/* EST — 2027 + Crisp CTA strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="mt-5 flex flex-col items-center gap-6"
          >
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[var(--pm-muted)]">
              {PROFILE.established} • WEB • CLOUD • WEB3 • AR
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/book" className="pm-outline-btn" data-cursor-label="Book">
                <span>Book a Strategy Call</span>
                <PlaymakerArrow className="w-7 h-3" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-7 h-[46px] rounded-full bg-[#6b122b] text-[#faf7f8] text-[14px] font-medium hover:bg-[#921b3d] transition-colors"
              >
                <span>See Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="GitHub"
                className="inline-flex items-center gap-2 px-5 h-[46px] rounded-full border border-[var(--pm-border)] bg-[var(--pm-surface)]/80 text-[#faf7f8] text-[14px] font-medium hover:border-[#f7b8cc] hover:text-[#f7b8cc] transition-colors"
              >
                <BrandLogo brandKey="github" className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PLAYMAKER CHROMATIC SCROLL STATEMENT + BUTCHERY FROSTED GLASS ID CARD */}
      <section className="pt-14 sm:pt-20 pb-24 sm:pb-32 relative z-10">
        <div className="pm-container space-y-20">
          <div className="max-w-5xl">
            <p className="font-mono text-xs text-[var(--pm-muted)] mb-6">Bidyadhar.me</p>

            <PlaymakerIntro
              text="AI-creative engineering from prompt to production. I architect cloud backends, ship Web3 systems, and craft interactive apps built to convert."
              className="text-3xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.12] tracking-[-0.025em]"
            />

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Link href="/about" className="pm-outline-btn">
                <span>About &amp; Credentials</span>
                <PlaymakerArrow className="w-7 h-3" />
              </Link>
              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[var(--pm-muted)]">
                <span className="text-[#f7b8cc]">{PROJECTS.length} Shipped Builds</span>
                <span>•</span>
                <span>8 Verified Cloud &amp; Sec Certs</span>
                <span>•</span>
                <span>300+ DSA Solved</span>
              </div>
            </div>
          </div>

          {/* Centered The Butchery Studio-style Frosted Glass ID Card with Photo */}
          <div className="pt-4">
            <IdentityGlassCard actionHref="/about" actionLabel="View Profile" />
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK — ASYMMETRIC PLAYMAKER EDITORIAL GALLERY */}
      <section id="work" className="py-16 sm:py-24 relative z-10">
        <div className="pm-container space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">
                Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] mt-2">
                Products built to ship &amp; scale.
              </h2>
            </div>
            <Link
              href="/work"
              className="pm-underline-link inline-flex items-center gap-2 text-sm font-light text-[var(--pm-muted)] hover:text-[#f7b8cc] transition-colors"
            >
              View all {PROJECTS.length} builds <ArrowRight className="w-4 h-4 inline" />
            </Link>
          </div>

          {/* Row 1: Asymmetric Narrow + Wide */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-8 lg:gap-10 items-start">
            {featuredProjects.slice(0, 2).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                aspect="aspect-[4/4.4] lg:aspect-auto lg:h-[430px]"
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>

          {/* Row 2: Wide + Portrait */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-8 lg:gap-10 items-start">
            {featuredProjects.slice(2, 4).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                aspect="aspect-[4/3.2] lg:aspect-auto lg:h-[410px]"
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>

          {/* Row 3: Feature Highlight + Archive CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-10 items-stretch">
            {featuredProjects[4] && (
              <ProjectCard
                project={featuredProjects[4]}
                aspect="h-[340px]"
                onSelect={() => setSelectedProject(featuredProjects[4])}
              />
            )}

            <div className="rounded-2xl border border-[var(--pm-border)] bg-gradient-to-br from-[#3d0a19] via-[#1c1018] to-[#0b0a0d] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="grain-overlay absolute inset-0 opacity-60" />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7b8cc]/15 border border-[#f7b8cc]/30 font-mono text-[11px] text-[#f7b8cc]">
                  <Layers className="w-3.5 h-3.5" /> {PROJECTS.length} Total Case Studies
                </span>
                <h3 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#faf7f8]">
                  Need Web3, Cloud, Mobile, or WebAR?
                </h3>
                <p className="text-sm sm:text-base font-light text-[#cbc4c9] max-w-md">
                  Filter every build by stack, launch live previews, or inspect code.
                </p>
              </div>
              <div className="relative z-10 pt-8">
                <Link href="/work" className="pm-outline-btn !border-white/30 !text-[#faf7f8]">
                  <span>View more work</span>
                  <PlaymakerArrow className="w-7 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WEBCROS DUAL-ROW REAL BRAND LOGO MARQUEE */}
      <section className="py-16 sm:py-20 border-y border-[var(--pm-border)] relative z-10 overflow-hidden">
        <div className="pm-container mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--pm-muted)]">
            Technology Stack (20+ Production Tools)
          </p>
          <p className="font-mono text-xs text-[#f7b8cc]">Cloud • Blockchain • Spatial • Core</p>
        </div>

        <div className="space-y-4 marquee-track">
          <div className="flex w-max gap-4 animate-marquee">
            {[...TECH_MARQUEE_ROW_1, ...TECH_MARQUEE_ROW_1].map((item, idx) => (
              <div
                key={`r1-${idx}`}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-[var(--pm-border)] bg-[var(--pm-surface)] hover:border-[#f7b8cc] hover:text-[#f7b8cc] transition-colors shrink-0"
              >
                <BrandLogo brandKey={item.key} className="w-6 h-6" />
                <span className="text-sm font-medium tracking-tight whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          <div className="flex w-max gap-4 animate-marquee-reverse">
            {[...TECH_MARQUEE_ROW_2, ...TECH_MARQUEE_ROW_2].map((item, idx) => (
              <div
                key={`r2-${idx}`}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-[var(--pm-border)] bg-[var(--pm-surface)] hover:border-[#f7b8cc] hover:text-[#f7b8cc] transition-colors shrink-0"
              >
                <BrandLogo brandKey={item.key} className="w-6 h-6" />
                <span className="text-sm font-medium tracking-tight whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PLAYMAKER TYPOGRAPHIC CAPABILITIES FLOW */}
      <section className="py-24 sm:py-32 relative z-10">
        <div className="pm-container space-y-10">
          <p className="font-mono text-xs text-[var(--pm-muted)]">Our Services</p>

          <div className="text-[7.5vw] sm:text-[3.25rem] lg:text-[4rem] font-normal leading-[1.16] tracking-[-0.02em]">
            {CAPABILITIES.map((cap, idx) => {
              const active = hoveredCapability.index === cap.index;
              return (
                <React.Fragment key={cap.index}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredCapability(cap)}
                    onFocus={() => setHoveredCapability(cap)}
                    className={`inline text-left transition-colors duration-200 ${
                      active ? 'text-[#f7b8cc]' : 'text-[var(--pm-text)] hover:text-[#f7b8cc]'
                    }`}
                  >
                    <span>{cap.title}</span>
                    <sup className="font-mono text-[0.26em] ml-1.5 mr-1 align-super text-[var(--pm-muted)] font-light">
                      {cap.index}
                    </sup>
                  </button>
                  {idx < CAPABILITIES.length - 1 && (
                    <span className="text-[var(--pm-muted)]/45 mx-2 sm:mx-3 font-light">/</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Dynamic hover preview strip */}
          <div className="tbs-glass rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="font-mono text-xs text-[#f7b8cc]">
                {`${hoveredCapability.index} // ${hoveredCapability.title}`}
              </span>
              <p className="text-base sm:text-lg font-normal">{hoveredCapability.shortDesc}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {hoveredCapability.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6b122b]/35 border border-[#f7b8cc]/25 font-mono text-xs text-[#faf7f8]"
                >
                  <BrandLogo brandKey={tool.replace(/\s+/g, '')} className="w-3.5 h-3.5 text-[#f7b8cc]" />
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <Link href="/about" className="pm-outline-btn">
              <span>Full stack &amp; timeline</span>
              <PlaymakerArrow className="w-7 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. WEBCROS PROCESS STRIP */}
      <section className="py-20 sm:py-24 border-t border-[var(--pm-border)] relative z-10">
        <div className="pm-container space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.025em] leading-[1.06] max-w-2xl">
              From{' '}
              <span className="inline-block px-3 py-0.5 bg-[#f7b8cc] text-[#14090e] -rotate-2 rounded-md font-semibold">
                idea
              </span>{' '}
              to launch in weeks, not months.
            </h2>
            <p className="text-sm sm:text-base font-light text-[var(--pm-muted)] max-w-sm">
              Zero agency middlemen. Direct senior architecture, weekly builds, full source handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="tbs-glass rounded-2xl p-7 space-y-4 hover:border-[#f7b8cc]/45 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-2 h-2 rounded-full bg-[#f7b8cc]" />
                  <CheckCircle2 className="w-4 h-4 text-[#f7b8cc]" />
                </div>
                <h3 className="text-2xl font-normal tracking-tight">{item.title}</h3>
                <p className="text-sm font-light text-[var(--pm-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PLAYMAKER HALF-SPACE 4-PANEL CREDENTIALS SHOWCASE */}
      <section className="py-20 sm:py-28 border-t border-[var(--pm-border)] relative z-10">
        <div className="pm-container space-y-12">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs text-[var(--pm-muted)]">Verified Credentials</p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.08]">
              Certified across <span className="text-[#f7b8cc]">AWS, Azure, Oracle</span> &amp;{' '}
              <span className="text-[#f7b8cc]">Google</span>.
            </h2>
          </div>

          <div className="pm-halfspace-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlightCerts.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl || '/about#certifications'}
                target={cert.credentialUrl ? '_blank' : undefined}
                rel={cert.credentialUrl ? 'noopener noreferrer' : undefined}
                data-cursor-label="Verify"
                className="pm-halfspace-card tbs-glass group rounded-2xl p-6 aspect-[249/285] flex flex-col justify-between hover:border-[#f7b8cc] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#6b122b]/40 border border-[#f7b8cc]/25 flex items-center justify-center text-[#f7b8cc] group-hover:bg-[#f7b8cc] group-hover:text-[#14090e] transition-colors">
                    <BrandLogo brandKey={cert.brandKey} className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--pm-muted)] group-hover:text-[#f7b8cc] transition-colors" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/5 font-mono text-[10px] text-[#f7b8cc]">
                    {cert.highlight} • {cert.date}
                  </span>
                  <h3 className="text-lg font-normal leading-snug group-hover:text-[#f7b8cc] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-light text-[var(--pm-muted)] inline-flex items-center gap-1">
                    {cert.issuer} <ArrowUpRight className="w-3.5 h-3.5" />
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div>
            <Link href="/about#certifications" className="pm-outline-btn">
              <span>All {CERTIFICATIONS.length} credentials &amp; resume</span>
              <PlaymakerArrow className="w-7 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FINAL CONVERSION BAND */}
      <section className="py-16 sm:py-24 relative z-10">
        <div className="pm-container">
          <div className="rounded-3xl border border-[#f7b8cc]/25 bg-gradient-to-br from-[#6b122b] via-[#3d0a19] to-[#120b10] p-8 sm:p-14 lg:p-16 text-[#faf7f8] flex flex-col lg:flex-row lg:items-center justify-between gap-10 relative overflow-hidden">
            <div className="grain-overlay absolute inset-0 opacity-65" />
            <div className="relative z-10 space-y-4 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f7b8cc]">
                Let&apos;s Ship Together
              </p>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.025em] leading-[1.06]">
                Ready to build? Pick a live slot or send a 60-second brief.
              </h2>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
              <Link
                href="/book"
                data-cursor-label="Book"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm sm:text-base font-semibold hover:bg-[#faf7f8] transition-colors"
              >
                <Calendar className="w-4 h-4" /> Book Meeting
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/30 text-[#faf7f8] text-sm sm:text-base font-medium hover:border-[#f7b8cc] hover:text-[#f7b8cc] transition-colors"
              >
                Start Brief <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

function ProjectCard({
  project,
  aspect,
  onSelect,
}: {
  project: ProjectItem;
  aspect: string;
  onSelect: () => void;
}) {
  return (
    <article
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      data-cursor-label="View"
      className="pm-work-card group cursor-pointer space-y-4"
    >
      <div
        className={`pm-work-media tbs-glass relative w-full ${aspect} rounded-[24px] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1`}
      >
        <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]">
          <ProjectVisualCanvas type={project.visualType} />
        </div>
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#0b0a0d]/85 backdrop-blur border border-white/15 font-mono text-[10px] text-[#f7b8cc]">
            {`${project.index} // ${project.category}`}
          </span>
        </div>
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-[#6b122b] font-mono text-[10px] text-[#faf7f8]">
          {project.impactMetric}
        </div>
      </div>

      <div className="pm-work-caption flex items-start justify-between gap-4 pt-1">
        <div className="space-y-1 max-w-md">
          <h3 className="text-xl sm:text-2xl font-normal tracking-tight group-hover:text-[#f7b8cc] transition-colors">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base font-light text-[var(--pm-muted)] leading-snug">
            {project.headline}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2.5 shrink-0 pt-1">
          <PlaymakerArrow className="w-7 h-3 text-[var(--pm-muted)] group-hover:text-[#f7b8cc] group-hover:translate-x-2 transition-all duration-300" />
          <div
            className="flex items-center gap-2 text-[var(--pm-muted)]"
            onClick={(e) => e.stopPropagation()}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open ${project.title} live site`}
                className="inline-flex items-center gap-0.5 font-mono text-[11px] hover:text-[#f7b8cc] transition-colors"
              >
                Live <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
            {project.fleetUrl && (
              <a
                href={project.fleetUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`${project.title} fleet console`}
                className="inline-flex items-center gap-0.5 font-mono text-[11px] hover:text-[#f7b8cc] transition-colors"
              >
                Fleet <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="inline-flex items-center gap-1 font-mono text-[11px] hover:text-[#f7b8cc] transition-colors"
              >
                <BrandLogo brandKey="github" className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            )}
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[var(--pm-muted)]/75">
            {project.tech.slice(0, 3).map((t) => (
              <BrandLogo key={t} brandKey={t.replace(/\s+/g, '')} className="w-3.5 h-3.5" />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
