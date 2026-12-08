'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye, X } from 'lucide-react';
import type { ProjectItem } from '@/lib/types';
import { ProjectVisualCanvas } from './ProjectVisuals';
import { BrandLogo } from './TechLogos';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [livePreview, setLivePreview] = useState(false);

  const handleClose = () => {
    setLivePreview(false);
    onClose();
  };

  useEffect(() => {
    if (!project) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLivePreview(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          data-lenis-prevent="true"
          className="fixed inset-0 z-[900] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overscroll-contain"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            data-lenis-prevent="true"
            className={`w-full max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl border border-[var(--pm-border)] bg-[#141117] text-[#faf7f8] shadow-2xl ${
              livePreview ? 'max-w-6xl' : 'max-w-3xl'
            }`}
          >
            {livePreview && project.liveUrl && project.embeddable !== false ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#f7b8cc]">{project.index}</span>
                    <div>
                      <h3 className="font-semibold text-base">{project.title}</h3>
                      <p className="text-xs font-mono text-[#8d868c] truncate max-w-[260px] sm:max-w-md">
                        {project.liveUrl}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLivePreview(false)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-xs font-medium hover:border-[#f7b8cc] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Details
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f7b8cc] text-[#14090e] text-xs font-semibold hover:bg-white transition-colors"
                    >
                      Open Live <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Close modal"
                      className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#f7b8cc] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="w-full h-[68vh] bg-[#0b0a0d]">
                  <iframe
                    src={project.liveUrl}
                    title={`${project.title} live preview`}
                    className="w-full h-full border-0 rounded-b-3xl"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  />
                </div>
              </div>
            ) : (
              <div>
                {/* Animated visual header */}
                <div className="relative h-64 sm:h-72 overflow-hidden rounded-t-3xl border-b border-white/10">
                  <ProjectVisualCanvas type={project.visualType} />
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close modal"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0b0a0d]/80 border border-white/20 text-[#faf7f8] flex items-center justify-center hover:bg-[#f7b8cc] hover:text-[#14090e] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#0b0a0d]/80 border border-[#f7b8cc]/30 font-mono text-[11px] text-[#f7b8cc]">
                      {`${project.index} // ${project.category}`}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#6b122b] font-mono text-[11px] text-[#faf7f8]">
                      {project.impactMetric}
                    </span>
                  </div>
                </div>

                {/* Case Study Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-[#f7b8cc] uppercase tracking-wider">
                        {project.role} • {project.year}
                      </p>
                      <h2 className="text-3xl font-semibold tracking-tight mt-1">{project.title}</h2>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-[#faf7f8]/85 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Key Outcomes */}
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8d868c]">
                      Built &amp; Shipped
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#faf7f8]/80"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f7b8cc] mt-2 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack */}
                  <div className="space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8d868c]">
                      Technology Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.04] text-xs font-medium text-[#faf7f8]/85"
                        >
                          <BrandLogo brandKey={t.replace(/\s+/g, '')} className="w-3.5 h-3.5 text-[#f7b8cc]" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={handleClose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm font-medium hover:border-[#f7b8cc] hover:text-[#f7b8cc] transition-colors"
                    >
                      Full Case Study <ArrowRight className="w-4 h-4" />
                    </Link>
                    {project.liveUrl && (
                      <>
                        {project.embeddable !== false && (
                          <button
                            type="button"
                            onClick={() => setLivePreview(true)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#f7b8cc]/40 text-sm font-medium text-[#f7b8cc] hover:bg-[#f7b8cc]/10 transition-colors"
                          >
                            <Eye className="w-4 h-4" /> Interactive Preview
                          </button>
                        )}
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-white transition-colors"
                        >
                          Open Live Site <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-sm font-medium hover:border-[#f7b8cc] transition-colors"
                      >
                        <BrandLogo brandKey="github" className="w-4 h-4" /> GitHub Source
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
