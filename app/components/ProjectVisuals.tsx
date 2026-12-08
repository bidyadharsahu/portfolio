'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { ProjectVisualType } from '@/lib/types';

/**
 * Animated internal product & UI scenes ("motion photos") inside frosted glass frames,
 * styled in Black, Wine, Light Pink, Grey, and Crisp White.
 */
export function ProjectVisualCanvas({
  type,
  compact = false,
}: {
  type: ProjectVisualType;
  compact?: boolean;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 40 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
    });
  };

  return (
    <div
      onPointerMove={handleMove}
      className="relative w-full h-full overflow-hidden bg-[#120c14] select-none"
    >
      {/* Dynamic wine-pink radial glass lighting */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(247, 184, 204, 0.16), transparent 46%), radial-gradient(circle at 78% 22%, rgba(107, 18, 43, 0.52), transparent 58%), #0f0a11`,
        }}
      />

      {/* Architectural grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,184,204,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,184,204,0.08) 1px, transparent 1px)',
          backgroundSize: compact ? '26px 26px' : '38px 38px',
        }}
      />

      {/* Gentle Ken Burns ambient zoom motion so every frame feels alive */}
      <motion.div
        className="relative w-full h-full"
        animate={{ scale: [1, 1.035, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        {type === 'towing' && <TowingScene compact={compact} />}
        {type === 'mobility' && <MobilityScene />}
        {type === 'netrikshop' && <NetrikShopScene compact={compact} />}
        {type === 'webar' && <WebARScene />}
        {type === 'qrmenu' && <QRMenuScene />}
        {type === 'blockchain' && <BlockchainScene />}
        {type === 'compression' && <CompressionScene />}
        {type === 'collab' && <CollabScene />}
        {type === 'campus' && <CampusScene />}
        {type === 'clinic' && <ClinicScene />}
        {type === 'tracker' && <TrackerScene />}
      </motion.div>

      <div className="grain-overlay absolute inset-0 opacity-45" />
    </div>
  );
}

function TowingScene({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center ${
        compact ? 'px-4 pt-10 pb-3' : 'px-5 pt-12 pb-5 sm:px-6'
      }`}
    >
      {/* Stacked MiTow Radar & Fleet Rescue Console (distinct from Namaste horizontal route) */}
      <div
        className={`w-full max-w-[300px] rounded-2xl border border-[#f7b8cc]/25 bg-[#0b0a0d]/72 backdrop-blur-xl flex flex-col items-center justify-between shadow-2xl relative overflow-hidden ${
          compact ? 'p-3 gap-2' : 'p-4 gap-3'
        }`}
      >
        {/* Top Fleet Live Bar */}
        <div className="w-full flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#faf7f8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f7b8cc] animate-ping" />
            RESCUE RADAR
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#6b122b] text-[#f7b8cc] border border-[#f7b8cc]/25">
            5 KYC DOCS ✓
          </span>
        </div>

        {/* Circular Sweeping Proximity Radar + Center Tow-Hook & Flatbed Vector */}
        <div
          className={`relative flex items-center justify-center ${
            compact ? 'w-20 h-20' : 'w-32 h-32 sm:w-36 sm:h-36'
          }`}
        >
          {/* Outer pulse ring */}
          <motion.div
            className="absolute inset-1 rounded-full border border-[#f7b8cc]/30"
            animate={{ scale: [0.88, 1.08, 0.88], opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-5 rounded-full border border-dashed border-[#f7b8cc]/25" />

          {/* Rotating conic radar beam */}
          <motion.div
            className="absolute inset-1 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(247,184,204,0.28) 0deg, rgba(107,18,43,0.18) 48deg, transparent 78deg)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />

          {/* Orbiting KYC Tow Truck Partner Nodes */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          >
            {!compact && (
              <span className="absolute top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#f7b8cc] text-[#14090e] font-mono text-[8px] font-bold shadow">
                TRK-04
              </span>
            )}
            <span className="absolute bottom-3 right-1 w-2 h-2 rounded-full bg-[#f7b8cc] ring-4 ring-[#f7b8cc]/20" />
            <span className="absolute bottom-5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#faf7f8]/80" />
          </motion.div>

          {/* Center Tow-Hook Emblem Core */}
          <div
            className={`relative z-10 rounded-xl bg-gradient-to-br from-[#6b122b] to-[#280812] border border-[#f7b8cc]/45 flex items-center justify-center shadow-[0_0_24px_rgba(247,184,204,0.25)] ${
              compact ? 'w-10 h-10' : 'w-14 h-14 rounded-2xl'
            }`}
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className={compact ? 'w-5 h-5 text-[#f7b8cc]' : 'w-7 h-7 text-[#f7b8cc]'}
            >
              <path
                d="M16 4v7.5m0 0c2.2 0 4 1.8 4 4 0 2.8-3.4 4.1-4 6.5-.4 1.6.9 3 2.5 3a3.5 3.5 0 0 0 3.5-3.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="16" cy="4.5" r="2" fill="#faf7f8" />
              <path d="M7 26.5h18" stroke="rgba(250,247,248,0.45)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Service Tags + 6-Digit Start PIN & ₹0 Due */}
        <div className="w-full space-y-2">
          {!compact && (
            <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[9px] text-[#faf7f8]/80">
              <span className="py-1 rounded-md bg-white/[0.04] border border-white/10">FLATBED</span>
              <span className="py-1 rounded-md bg-white/[0.04] border border-white/10">JUMPSTART</span>
              <span className="py-1 rounded-md bg-white/[0.04] border border-white/10">FUEL/TYRE</span>
            </div>
          )}

          <div
            className={`flex items-center justify-between rounded-xl border border-[#f7b8cc]/25 bg-white/[0.04] ${
              compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
            }`}
          >
            <div>
              <p className="text-[9px] font-mono uppercase tracking-wider text-[#918990]">
                Arrival Code
              </p>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#faf7f8]">
                482 910
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] text-[10px] font-mono font-bold">
              ₹0 BOOK
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobilityScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-5 sm:p-7">
      {/* Frosted Glass App Frame */}
      <div className="w-full max-w-[420px] h-full max-h-[270px] rounded-2xl border border-[#f7b8cc]/20 bg-[#0b0a0d]/65 backdrop-blur-xl p-4 flex flex-col justify-between shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#918990]">
          <span className="inline-flex items-center gap-1.5 text-[#faf7f8]">
            <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
            NAMASTE DISPATCH
          </span>
          <span className="text-[#f7b8cc]">0% DRIVER CUT</span>
        </div>

        <svg viewBox="0 0 380 150" className="w-full h-36">
          <path
            d="M20 128 C90 92, 130 112, 195 72 C255 34, 305 56, 358 22"
            fill="none"
            stroke="rgba(247,184,204,0.2)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <motion.path
            d="M20 128 C90 92, 130 112, 195 72 C255 34, 305 56, 358 22"
            fill="none"
            stroke="#f7b8cc"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="10 8"
            animate={{ strokeDashoffset: [0, -72] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="24" cy="126" r="6" fill="#faf7f8" />
          <circle cx="354" cy="24" r="8" fill="#f7b8cc" />
          <motion.g
            animate={{ x: [0, 110, 0], y: [0, -52, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="92" y="84" width="58" height="22" rx="11" fill="#6b122b" stroke="#f7b8cc" strokeWidth="1.5" />
            <text x="121" y="99" textAnchor="middle" fill="#faf7f8" fontSize="9.5" fontFamily="monospace">
              LIVE • 3M
            </text>
          </motion.g>
        </svg>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
          <div>
            <p className="text-[11px] font-medium text-[#faf7f8]">Airport Express • Matched</p>
            <p className="text-[10px] font-mono text-[#918990]">Live route sync across 3+ cities</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] text-[10px] font-mono font-bold">
            ₹142
          </span>
        </div>
      </div>
    </div>
  );
}

function NetrikShopScene({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center ${
        compact ? 'px-4 pt-10 pb-3' : 'px-5 pt-12 pb-5 sm:px-7'
      }`}
    >
      <div
        className={`w-full max-w-[420px] rounded-2xl border border-[#f7b8cc]/25 bg-[#0b0a0d]/76 backdrop-blur-xl shadow-2xl flex flex-col justify-between relative overflow-hidden ${
          compact ? 'p-3.5 gap-2.5' : 'p-5 gap-4'
        }`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#faf7f8]">
            <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
            NETRIK SHOP OS
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#6b122b] text-[#f7b8cc] border border-[#f7b8cc]/25">
            AI WAITER • KTS
          </span>
        </div>

        <div className="space-y-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left">
            <p className="text-[9px] font-mono text-[#918990]">GUEST • TABLE 07 (NO APP)</p>
            <p className="text-[11px] text-[#faf7f8] mt-0.5">
              &ldquo;Any gluten-free spicy starter?&rdquo;
            </p>
          </div>

          <motion.div
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            className="rounded-xl border border-[#f7b8cc]/30 bg-[#3d0a19]/65 px-3 py-2 text-left"
          >
            <p className="text-[9px] font-mono text-[#f7b8cc]">AI WAITER → KITCHEN #KTS-19</p>
            <p className="text-[11px] text-[#faf7f8] mt-0.5">
              Crisp Peri-Peri Paneer • Allergy tag synced
            </p>
          </motion.div>
        </div>

        {!compact && (
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[9.5px]">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] py-1.5">
              <p className="text-[#918990]">TABLES</p>
              <p className="text-[#faf7f8] font-semibold">14 LIVE</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] py-1.5">
              <p className="text-[#918990]">TENANTS</p>
              <p className="text-[#f7b8cc] font-semibold">ISOLATED</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] py-1.5">
              <p className="text-[#918990]">KTS SYNC</p>
              <p className="text-[#faf7f8] font-semibold">REAL-TIME</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WebARScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="relative w-full max-w-[360px] h-64 rounded-2xl border border-[#f7b8cc]/25 bg-[#0b0a0d]/55 backdrop-blur-xl flex items-center justify-center overflow-hidden shadow-2xl">
        {/* Camera HUD Reticles */}
        <span className="absolute top-3.5 left-3.5 w-5 h-5 border-t-2 border-l-2 border-[#f7b8cc]" />
        <span className="absolute top-3.5 right-3.5 w-5 h-5 border-t-2 border-r-2 border-[#f7b8cc]" />
        <span className="absolute bottom-3.5 left-3.5 w-5 h-5 border-b-2 border-l-2 border-[#f7b8cc]" />
        <span className="absolute bottom-3.5 right-3.5 w-5 h-5 border-b-2 border-r-2 border-[#f7b8cc]" />

        {/* Sweeping laser scan beam */}
        <motion.div
          className="absolute left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#f7b8cc] to-transparent opacity-70"
          animate={{ top: ['16%', '84%', '16%'] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Rotating 3D isometric AR model */}
        <motion.svg
          viewBox="0 0 180 180"
          className="w-40 h-40"
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon
            points="90,22 148,55 148,123 90,156 32,123 32,55"
            fill="rgba(107,18,43,0.48)"
            stroke="#f7b8cc"
            strokeWidth="2"
          />
          <polyline points="32,55 90,88 148,55" fill="none" stroke="#faf7f8" strokeWidth="1.6" />
          <line x1="90" y1="88" x2="90" y2="156" stroke="#faf7f8" strokeWidth="1.6" />
          <motion.circle
            cx="90"
            cy="88"
            r="18"
            fill="none"
            stroke="#f7b8cc"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '90px 88px' }}
          />
        </motion.svg>

        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#f7b8cc]/30 bg-[#0b0a0d]/85 px-3 py-1 whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#faf7f8]">
            WEBXR LOCKED • 60 FPS
          </span>
        </div>
      </div>
    </div>
  );
}

function QRMenuScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center px-6 pt-12 pb-5">
      <div className="w-full max-w-[380px] rounded-2xl border border-[#f7b8cc]/25 bg-[#150f18]/80 backdrop-blur-xl p-5 shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#6b122b] border border-[#f7b8cc]/30 flex items-center justify-center text-[#f7b8cc] font-mono text-xs font-bold">
              T4
            </div>
            <div>
              <p className="text-xs font-semibold text-[#faf7f8]">Table 04 — Live Order</p>
              <p className="text-[10px] font-mono text-[#918990]">Contactless Kitchen Sync</p>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#f7b8cc]/15 text-[#f7b8cc]">
            LIVE PWA
          </span>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4 items-center">
          <div className="space-y-2.5">
            <motion.div
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
            >
              <p className="text-[11px] font-medium text-[#faf7f8]">Truffle Pasta × 2</p>
              <p className="text-[10px] font-mono text-[#f7b8cc]">Preparing in Kitchen</p>
            </motion.div>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] text-[10px] font-semibold">
                Order Sent ✓
              </span>
              <span className="px-2.5 py-1 rounded-full border border-[#f7b8cc]/20 text-[#faf7f8] text-[10px] font-mono">
                ₹480
              </span>
            </div>
          </div>

          <div className="relative w-20 h-20 rounded-xl bg-[#faf7f8] p-2 shrink-0">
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
      <div className="w-full max-w-[380px] rounded-2xl border border-[#f7b8cc]/20 bg-[#0b0a0d]/65 backdrop-blur-xl p-4 space-y-2 shadow-2xl">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#918990]">
          <span className="text-[#f7b8cc]">SOLIDITY // CHAINLINK ORACLE</span>
          <span>VERIFIED TX</span>
        </div>

        <svg viewBox="0 0 360 200" className="w-full h-44">
          <line x1="85" y1="60" x2="275" y2="60" stroke="rgba(247,184,204,0.28)" strokeWidth="2" />
          <line x1="85" y1="60" x2="180" y2="155" stroke="rgba(247,184,204,0.28)" strokeWidth="2" />
          <line x1="275" y1="60" x2="180" y2="155" stroke="rgba(247,184,204,0.28)" strokeWidth="2" />

          <motion.circle
            cx={85}
            cy={60}
            r="5.5"
            fill="#f7b8cc"
            initial={{ cx: 85, cy: 60 }}
            animate={{ cx: [85, 275, 180, 85], cy: [60, 60, 155, 60] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
          />

          {[
            { cx: 85, cy: 60, label: 'RIDER' },
            { cx: 275, cy: 60, label: 'ORACLE' },
            { cx: 180, cy: 155, label: 'ESCROW' },
          ].map((n) => (
            <g key={n.label}>
              <polygon
                points={`${n.cx},${n.cy - 28} ${n.cx + 24},${n.cy - 14} ${n.cx + 24},${n.cy + 14} ${n.cx},${n.cy + 28} ${n.cx - 24},${n.cy + 14} ${n.cx - 24},${n.cy - 14}`}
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
    </div>
  );
}

function CompressionScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-[360px] rounded-2xl border border-[#f7b8cc]/25 bg-[#0b0a0d]/70 backdrop-blur-xl p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#918990]">RAW PDF PAYLOAD</span>
          <span className="text-[#faf7f8]">18.4 MB</span>
        </div>
        <div className="h-3.5 w-full rounded-full bg-[#faf7f8]/10 overflow-hidden p-0.5">
          <div className="h-full w-full rounded-full bg-[#918990]/40" />
        </div>

        <div className="flex items-center justify-between text-xs font-mono pt-1">
          <span className="text-[#f7b8cc]">HUFFMAN + RLE</span>
          <span className="text-[#f7b8cc] font-bold">11.0 MB (-40%)</span>
        </div>
        <div className="h-3.5 w-full rounded-full bg-[#faf7f8]/10 overflow-hidden p-0.5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#6b122b] to-[#f7b8cc]"
            initial={{ width: '95%' }}
            animate={{ width: ['95%', '60%', '60%', '95%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </div>
  );
}

function CollabScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-[340px] rounded-2xl border border-[#f7b8cc]/25 bg-[#150f18]/85 backdrop-blur-xl p-5 space-y-3 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#f7b8cc]">SIH // AI + PLAGIARISM CHECK</span>
          <span className="text-[10px] font-mono text-[#faf7f8]">99.4% ORIGINAL</span>
        </div>
        <div className="flex gap-2">
          {['AWS', 'Python', 'React', 'MySQL'].map((t) => (
            <span key={t} className="px-2.5 py-1 rounded bg-[#6b122b]/65 text-[10px] font-mono text-[#faf7f8]">
              {t}
            </span>
          ))}
        </div>
        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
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
      <div className="grid grid-cols-2 gap-3 w-full max-w-[330px]">
        <div className="rounded-2xl border border-[#f7b8cc]/25 bg-[#150f18]/85 backdrop-blur-xl p-4 shadow-xl">
          <p className="text-[10px] font-mono text-[#918990]">SGPA ENGINE</p>
          <p className="text-2xl font-bold text-[#f7b8cc] mt-1">8.94</p>
        </div>
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-2xl border border-[#f7b8cc]/30 bg-[#6b122b]/55 backdrop-blur-xl p-4 shadow-xl"
        >
          <p className="text-[10px] font-mono text-[#f7b8cc]">EXAM ALERT</p>
          <p className="text-xs font-medium text-[#faf7f8] mt-1.5">Live Timetable Synced</p>
        </motion.div>
      </div>
    </div>
  );
}

function ClinicScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-[300px] rounded-2xl border border-[#f7b8cc]/25 bg-[#0b0a0d]/70 backdrop-blur-xl p-5 shadow-2xl">
        <svg viewBox="0 0 280 110" className="w-full">
          <motion.path
            d="M10 55 H70 L90 22 L115 90 L138 35 L155 55 H270"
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
    </div>
  );
}

function TrackerScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-[290px] space-y-2.5">
        {['Deploy Supabase Auth', 'Audit API Latency', 'Ship v2 Release'].map((task, i) => (
          <motion.div
            key={task}
            className="flex items-center justify-between rounded-xl border border-[#f7b8cc]/20 bg-[#150f18]/85 backdrop-blur-xl px-4 py-2.5 shadow-lg"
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
