'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Eye } from 'lucide-react';
import { PROJECTS } from '@/lib/portfolio-data';
import { ProjectVisualCanvas } from '@/app/components/ProjectVisuals';
import { BrandLogo } from '@/app/components/TechLogos';

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const index = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const [liveMode, setLiveMode] = useState(false);

  return (
    <div className="pt-32 pb-24 relative z-10">
      <div className="pm-container space-y-16">
        {/* Back Breadcrumb */}
        <div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--pm-muted)] hover:text-[#f7b8cc] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Work
          </Link>
        </div>

        {/* Playmaker .case-hero_intro 2-Column Metadata + Giant Title */}
        <section className="grid grid-cols-1 lg:grid-cols-[0.34fr_0.66fr] gap-10 items-start border-b border-[var(--pm-border)] pb-14">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)] mb-2">
                {`${project.index} // Scope & Year`}
              </p>
              <ul className="space-y-1 text-sm font-light">
                <li>{project.category}</li>
                <li>{project.role}</li>
                <li className="text-[#f7b8cc] font-mono text-xs pt-1">
                  {project.impactMetric} • {project.year}
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--pm-border)] bg-[var(--pm-surface)] text-xs font-mono"
                >
                  <BrandLogo brandKey={t.replace(/\s+/g, '')} className="w-3.5 h-3.5 text-[#f7b8cc]" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.025em] leading-[1.06]">
              {project.title} — {project.headline}
            </h1>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => setLiveMode((v) => !v)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    {liveMode ? 'Show Visual Architecture' : 'Interactive Live Preview'}
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--pm-border)] text-sm font-medium hover:border-[#f7b8cc] transition-colors"
                  >
                    Open Live Site <ArrowUpRight className="w-4 h-4" />
                  </a>
                </>
              )}
              {project.fleetUrl && (
                <a
                  href={project.fleetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--pm-border)] text-sm font-medium hover:border-[#f7b8cc] transition-colors"
                >
                  Fleet Console <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--pm-border)] text-sm font-medium hover:border-[#f7b8cc] transition-colors"
                >
                  <BrandLogo brandKey="github" className="w-4 h-4" /> Source Code
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Full-bleed Case Media / Interactive Live Iframe */}
        <section className="rounded-3xl overflow-hidden border border-[var(--pm-border)] bg-[#110d13] shadow-2xl">
          {liveMode && project.liveUrl ? (
            <div className="w-full h-[72vh]">
              <iframe
                src={project.liveUrl}
                title={`${project.title} interactive demo`}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
          ) : (
            <div className="w-full h-[360px] sm:h-[500px]">
              <ProjectVisualCanvas type={project.visualType} />
            </div>
          )}
        </section>

        {/* Architecture & Deliverables */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">Overview</p>
            <p className="text-lg sm:text-xl font-light leading-relaxed text-[var(--pm-text)]/90">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f7b8cc]">
              Key Engineering Deliverables
            </p>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {project.highlights.map((item, i) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-5 space-y-2"
                >
                  <span className="font-mono text-[11px] text-[#f7b8cc]">0{i + 1}</span>
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Case Study Navigation + Book CTA */}
        <section className="pt-12 border-t border-[var(--pm-border)] flex flex-wrap items-center justify-between gap-6">
          <Link
            href={`/work/${nextProject.slug}`}
            data-cursor-label="Next"
            className="group space-y-1"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)]">
              Next Case Study
            </p>
            <p className="text-2xl sm:text-3xl font-normal group-hover:text-[#f7b8cc] transition-colors inline-flex items-center gap-3">
              {nextProject.title}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </p>
          </Link>

          <Link href="/book" className="pm-outline-btn" data-cursor-label="Book">
            <span>Build something similar</span>
            <Calendar className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
