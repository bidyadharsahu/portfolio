'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { ProjectVisualType } from '@/lib/types';

export function ProjectVisualCanvas({
  type,
  compact = false,
}: {
  type: ProjectVisualType;
  compact?: boolean;
}) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#130f15] select-none">
      {/* Subtle architectural dark wine backdrop & grain */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 22%, rgba(107, 18, 43, 0.48), transparent 56%), radial-gradient(circle at 20% 85%, rgba(247, 184, 204, 0.14), transparent 52%), #110d13',
        }}
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,184,204,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,184,204,0.08) 1px, transparent 1px)',
          backgroundSize: compact ? '28px 28px' : '40px 40px',
        }}
      />

      {type === 'mobility' && <MobilityScene />}
      {type === 'webar' && <WebARScene />}
      {type === 'qrmenu' && <QRMenuScene />}
      {type === 'blockchain' && <BlockchainScene />}
      {type === 'compression' && <CompressionScene />}
      {type === 'collab' && <CollabScene />}
      {type === 'campus' && <CampusScene />}
      {type === 'clinic' && <ClinicScene />}
      {type === 'tracker' && <TrackerScene />}
    </div>
  );
}

function MobilityScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <svg viewBox="0 0 400 320" className="w-full h-full max-w-[380px]">
        {/* City street vectors */}
        <path
          d="M25 260 C95 215, 130 230, 195 165 C255 105, 310 135, 370 65"
          fill="none"
          stroke="rgba(247,184,204,0.22)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <motion.path
          d="M25 260 C95 215, 130 230, 195 165 C255 105, 310 135, 370 65"
          fill="none"
          stroke="#f7b8cc"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="10 8"
          animate={{ strokeDashoffset: [0, -72] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
        {/* Origin & destination nodes */}
        <circle cx="52" cy="244" r="7" fill="#faf7f8" />
        <circle cx="352" cy="84" r="9" fill="#f7b8cc" />
        <motion.circle
          cx="352"
          cy="84"
          r="20"
          fill="none"
          stroke="#f7b8cc"
          strokeWidth="1.5"
          initial={{ scale: 0.8, opacity: 0.8 }}
          animate={{ scale: [0.8, 1.4], opacity: [0.8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '352px 84px' }}
        />
        {/* Live rider marker */}
        <motion.g
          animate={{ x: [0, 75, 0], y: [0, -68, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="148" y="160" width="54" height="24" rx="12" fill="#6b122b" stroke="#f7b8cc" strokeWidth="1.5" />
          <text x="175" y="176" textAnchor="middle" fill="#faf7f8" fontSize="10" fontFamily="monospace">
            LIVE
          </text>
        </motion.g>
      </svg>
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-[#f7b8cc]/20 bg-[#0b0a0d]/80 backdrop-blur-md px-4 py-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#f7b8cc]">Dispatch Engine</p>
          <p className="text-xs font-medium text-[#faf7f8] mt-0.5">0% Hidden Cut • 24/7 Route Match</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] text-[10px] font-mono font-bold">
          3+ CITIES
        </span>
      </div>
    </div>
  );
}

function WebARScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      {/* Camera corner reticles */}
      <div className="relative w-56 h-56 flex items-center justify-center">
        <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#f7b8cc]" />
        <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#f7b8cc]" />
        <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#f7b8cc]" />
        <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#f7b8cc]" />

        {/* Animated isometric 3D cube */}
        <motion.svg
          viewBox="0 0 180 180"
          className="w-40 h-40"
          animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon
            points="90,22 148,55 148,123 90,156 32,123 32,55"
            fill="rgba(107,18,43,0.45)"
            stroke="#f7b8cc"
            strokeWidth="2"
          />
          <polyline points="32,55 90,88 148,55" fill="none" stroke="#faf7f8" strokeWidth="1.6" />
          <line x1="90" y1="88" x2="90" y2="156" stroke="#faf7f8" strokeWidth="1.6" />
          <motion.circle
            cx="90"
            cy="88"
            r="16"
            fill="none"
            stroke="#f7b8cc"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '90px 88px' }}
          />
        </motion.svg>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#f7b8cc]/25 bg-[#0b0a0d]/85 px-3 py-1 whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#faf7f8]">WEBXR // NO APP NEEDED</span>
      </div>
    </div>
  );
}

function QRMenuScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center px-6 pt-12 pb-5">
      <div className="w-full max-w-[360px] rounded-2xl border border-[#f7b8cc]/20 bg-[#171219]/90 p-5 shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#6b122b] flex items-center justify-center text-[#f7b8cc] font-mono text-xs font-bold">
              T4
            </div>
            <div>
              <p className="text-xs font-semibold text-[#faf7f8]">Table 04 — Live Order</p>
              <p className="text-[10px] font-mono text-[#8d868c]">Contactless Kitchen Sync</p>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f7b8cc]/15 text-[#f7b8cc]">PWA</span>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4 items-center">
          <div className="space-y-2.5">
            <div className="h-2.5 w-4/5 rounded bg-[#faf7f8]/80" />
            <div className="h-2 w-3/5 rounded bg-[#8d868c]/45" />
            <div className="pt-2 flex gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] text-[10px] font-semibold">
                Order Sent ✓
              </span>
              <span className="px-2.5 py-1 rounded-full border border-[#f7b8cc]/20 text-[#faf7f8] text-[10px] font-mono">
                ₹480
              </span>
            </div>
          </div>

          {/* Crisp minimal QR vector + scan beam */}
          <div className="relative w-20 h-20 rounded-xl bg-[#faf7f8] p-2">
            <svg viewBox="0 0 24 24" fill="#14090e" className="w-full h-full">
              <rect x="2" y="2" width="7" height="7" rx="1" />
              <rect x="3.5" y="3.5" width="4" height="4" fill="#faf7f8" />
              <rect x="4.5" y="4.5" width="2" height="2" />
              <rect x="15" y="2" width="7" height="7" rx="1" />
              <rect x="16.5" y="3.5" width="4" height="4" fill="#faf7f8" />
              <rect x="17.5" y="4.5" width="2" height="2" />
              <rect x="2" y="15" width="7" height="7" rx="1" />
              <rect x="3.5" y="16.5" width="4" height="4" fill="#faf7f8" />
              <rect x="4.5" y="17.5" width="2" height="2" />
              <rect x="11" y="11" width="3" height="3" />
              <rect x="16" y="14" width="6" height="2" />
              <rect x="15" y="18" width="4" height="4" />
              <rect x="11" y="3" width="2" height="6" />
            </svg>
            <motion.div
              className="absolute left-1 right-1 h-0.5 bg-[#6b122b] shadow-[0_0_8px_#6b122b]"
              animate={{ top: ['12%', '85%', '12%'] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function BlockchainScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <svg viewBox="0 0 360 280" className="w-full h-full max-w-[340px]">
        <line x1="90" y1="80" x2="270" y2="80" stroke="rgba(247,184,204,0.28)" strokeWidth="2" />
        <line x1="90" y1="80" x2="180" y2="210" stroke="rgba(247,184,204,0.28)" strokeWidth="2" />
        <line x1="270" y1="80" x2="180" y2="210" stroke="rgba(247,184,204,0.28)" strokeWidth="2" />

        <motion.circle
          cx={90}
          cy={80}
          r="5"
          fill="#f7b8cc"
          initial={{ cx: 90, cy: 80 }}
          animate={{ cx: [90, 270, 180, 90], cy: [80, 80, 210, 80] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
        />

        {[
          { cx: 90, cy: 80, label: 'RIDER' },
          { cx: 270, cy: 80, label: 'ORACLE' },
          { cx: 180, cy: 210, label: 'ESCROW' },
        ].map((n) => (
          <g key={n.label}>
            <polygon
              points={`${n.cx},${n.cy - 30} ${n.cx + 26},${n.cy - 15} ${n.cx + 26},${n.cy + 15} ${n.cx},${n.cy + 30} ${n.cx - 26},${n.cy + 15} ${n.cx - 26},${n.cy - 15}`}
              fill="#420a1a"
              stroke="#f7b8cc"
              strokeWidth="2"
            />
            <text x={n.cx} y={n.cy + 4} textAnchor="middle" fill="#faf7f8" fontSize="9.5" fontFamily="monospace">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CompressionScene() {
  return (
    <div className="relative w-full h-full flex flex-col justify-center p-7 gap-5">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-[#8d868c]">RAW PDF PAYLOAD</span>
        <span className="text-[#faf7f8]">18.4 MB</span>
      </div>
      <div className="h-4 w-full rounded-full bg-[#faf7f8]/10 overflow-hidden p-0.5">
        <div className="h-full w-full rounded-full bg-[#8d868c]/40" />
      </div>

      <div className="flex items-center justify-between text-xs font-mono pt-2">
        <span className="text-[#f7b8cc]">HUFFMAN + RLE</span>
        <span className="text-[#f7b8cc] font-bold">11.0 MB (-40%)</span>
      </div>
      <div className="h-4 w-full rounded-full bg-[#faf7f8]/10 overflow-hidden p-0.5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#6b122b] to-[#f7b8cc]"
          initial={{ width: '95%' }}
          animate={{ width: ['95%', '60%', '60%', '95%'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}

function CollabScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-[330px] rounded-2xl border border-[#f7b8cc]/20 bg-[#171219]/90 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#f7b8cc]">SIH // AI + PLAGIARISM CHECK</span>
          <span className="text-[10px] font-mono text-[#faf7f8]">99.4% ORIGINAL</span>
        </div>
        <div className="flex gap-2">
          {['AWS', 'Python', 'React', 'MySQL'].map((t) => (
            <span key={t} className="px-2 py-1 rounded bg-[#6b122b]/60 text-[10px] font-mono text-[#faf7f8]">
              {t}
            </span>
          ))}
        </div>
        <div className="h-1.5 w-full rounded bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-[#f7b8cc]"
            animate={{ width: ['35%', '99%', '35%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </div>
  );
}

function CampusScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="grid grid-cols-2 gap-3 w-full max-w-[320px]">
        <div className="rounded-xl border border-[#f7b8cc]/20 bg-[#171219]/90 p-4">
          <p className="text-[10px] font-mono text-[#8d868c]">SGPA ENGINE</p>
          <p className="text-2xl font-bold text-[#f7b8cc] mt-1">8.94</p>
        </div>
        <div className="rounded-xl border border-[#f7b8cc]/20 bg-[#6b122b]/45 p-4">
          <p className="text-[10px] font-mono text-[#f7b8cc]">EXAM ALERT</p>
          <p className="text-xs font-medium text-[#faf7f8] mt-1.5">Live Timetable Updated</p>
        </div>
      </div>
    </div>
  );
}

function ClinicScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <svg viewBox="0 0 280 120" className="w-full max-w-[260px]">
        <motion.path
          d="M10 60 H70 L90 25 L115 95 L138 40 L155 60 H270"
          fill="none"
          stroke="#f7b8cc"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="320"
          animate={{ strokeDashoffset: [320, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

function TrackerScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-[280px] space-y-2.5">
        {['Deploy Supabase Auth', 'Audit API Latency', 'Ship v2 Release'].map((task, i) => (
          <motion.div
            key={task}
            className="flex items-center justify-between rounded-xl border border-[#f7b8cc]/15 bg-[#171219]/90 px-4 py-2.5"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
          >
            <span className="text-xs text-[#faf7f8]">{task}</span>
            <span className="w-4 h-4 rounded-full bg-[#f7b8cc] text-[#14090e] text-[10px] flex items-center justify-center font-bold">
              ✓
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
