'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/lib/portfolio-data';
import type { ProjectCategory, ProjectItem } from '@/lib/types';
import { ProjectVisualCanvas } from '../components/ProjectVisuals';
import { BrandLogo } from '../components/TechLogos';
import ProjectModal from '../components/ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Cloud & Systems',
  'Web3 & Blockchain',
  'AR & 3D',
  'Mobile',
];

export default function WorkPage() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PROJECTS.length };
    for (const cat of CATEGORIES) {
      if (cat !== 'All') {
        map[cat] = PROJECTS.filter((p) => p.category === cat).length;
      }
    }
    return map;
  }, []);

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="pt-32 pb-24 relative z-10">
      <div className="pm-container space-y-14">
        {/* Header */}
        <div className="space-y-5 max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f7b8cc]">
            Work Archive // {PROJECTS.length} Builds
          </p>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[1.04]">
            Engineered across web, cloud, blockchain &amp; spatial AR.
          </h1>
          <p className="text-base sm:text-lg text-[var(--pm-muted)] max-w-2xl">
            Click any card to inspect architecture highlights, tech logos, GitHub source, or launch
            a live interactive preview.
          </p>
        </div>

        {/* Sambit-inspired filter pills with counts */}
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono transition-all ${
                  active
                    ? 'bg-[#f7b8cc] text-[#14090e] font-semibold shadow-lg'
                    : 'border border-[var(--pm-border)] bg-[var(--pm-surface)] text-[var(--pm-muted)] hover:border-[#f7b8cc]/60 hover:text-[var(--pm-text)]'
                }`}
              >
                {cat} ({counts[cat]})
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              data-cursor-label="View"
              className="tbs-glass group cursor-pointer rounded-[22px] overflow-hidden hover:border-[#f7b8cc]/55 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden border-b border-[var(--pm-border)]">
                <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                  <ProjectVisualCanvas type={project.visualType} compact />
                </div>
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#0b0a0d]/85 border border-white/15 font-mono text-[10px] text-[#f7b8cc]">
                  {`${project.index} // ${project.category}`}
                </span>
                <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#6b122b] font-mono text-[10px] text-[#faf7f8]">
                  {project.impactMetric}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-medium tracking-tight group-hover:text-[#f7b8cc] transition-colors">
                      {project.title}
                    </h2>
                    <span className="font-mono text-[11px] text-[var(--pm-muted)]">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--pm-muted)] leading-relaxed">
                    {project.headline}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-[var(--pm-border)] text-[11px] font-mono text-[var(--pm-muted)]"
                      >
                        <BrandLogo brandKey={t.replace(/\s+/g, '')} className="w-3 h-3 text-[#f7b8cc]" />
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[var(--pm-border)] text-xs font-mono">
                    <span className="inline-flex items-center gap-1 text-[#f7b8cc]">
                      Open Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-[#f7b8cc] transition-colors"
                        >
                          Live <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.fleetUrl && (
                        <a
                          href={project.fleetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-[#f7b8cc] transition-colors"
                        >
                          Fleet <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#f7b8cc] transition-colors"
                        >
                          <BrandLogo brandKey="github" className="w-3 h-3" /> GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--pm-border)]">
          <p className="text-xl font-medium">Want something like this built for your brand?</p>
          <Link href="/book" className="pm-outline-btn" data-cursor-label="Book">
            <span>Schedule a Call</span>
            <ArrowRight className="w-4 h-4 pm-btn-arrow" />
          </Link>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
