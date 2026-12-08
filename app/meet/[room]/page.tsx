'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, ExternalLink, ShieldCheck, Video } from 'lucide-react';
import toast from 'react-hot-toast';
import { PROFILE } from '@/lib/portfolio-data';

type RoomEngine = 'mirotalk' | 'vdoninja';

export default function MeetingRoomPage({ params }: { params: { room: string } }) {
  const safeRoom = decodeURIComponent(params.room || 'portfolio-call')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 64);

  const [engine, setEngine] = useState<RoomEngine>('mirotalk');
  const [guestName, setGuestName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const qName = sp.get('name');
      if (qName) setGuestName(qName.trim());
    } catch {
      // Ignore invalid query string
    }
  }, []);

  const roomUrl =
    typeof window !== 'undefined' ? window.location.href : `${PROFILE.website}/meet/${safeRoom}`;

  const mirotalkSrc = (() => {
    const q = new URLSearchParams({
      room: safeRoom,
      audio: '1',
      video: '1',
      screen: '1',
      chat: '1',
      noiseSuppression: '1',
    });
    if (guestName) q.set('name', guestName);
    return `https://p2p.mirotalk.com/join?${q.toString()}`;
  })();

  const vdoSrc = `https://vdo.ninja/?room=${encodeURIComponent(
    safeRoom
  )}&screensharebutton&chatbutton&videocontrols`;

  const activeSrc = engine === 'mirotalk' ? mirotalkSrc : vdoSrc;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(roomUrl);
      setCopied(true);
      toast.success('Meeting link copied — both participants join the same room!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('Could not copy link automatically.');
    }
  };

  return (
    <div className="pt-28 pb-16 relative z-10">
      <div className="pm-container space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              href="/book"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--pm-muted)] hover:text-[#f7b8cc] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Scheduler
            </Link>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6b122b] border border-[#f7b8cc]/30 font-mono text-[11px] text-[#f7b8cc]">
                <span className="w-2 h-2 rounded-full bg-[#f7b8cc] animate-pulse" />
                LIVE CALL ROOM
              </span>
              <h1 className="text-xl sm:text-2xl font-normal tracking-tight text-[#faf7f8]">
                {safeRoom}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Engine Switcher (Primary / Backup deterministic P2P) */}
            <div className="inline-flex rounded-full border border-[var(--pm-border)] bg-[var(--pm-surface)] p-1 text-xs font-mono">
              <button
                type="button"
                onClick={() => setEngine('mirotalk')}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  engine === 'mirotalk'
                    ? 'bg-[#f7b8cc] text-[#14090e] font-semibold'
                    : 'text-[var(--pm-muted)] hover:text-[#faf7f8]'
                }`}
              >
                P2P Room
              </button>
              <button
                type="button"
                onClick={() => setEngine('vdoninja')}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  engine === 'vdoninja'
                    ? 'bg-[#f7b8cc] text-[#14090e] font-semibold'
                    : 'text-[var(--pm-muted)] hover:text-[#faf7f8]'
                }`}
              >
                Backup Cam
              </button>
            </div>

            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--pm-border)] bg-[var(--pm-surface)] text-xs font-mono text-[#faf7f8] hover:border-[#f7b8cc] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#f7b8cc]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Invite Link'}
            </button>

            <a
              href={activeSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f7b8cc] text-[#14090e] text-xs font-semibold hover:bg-[#faf7f8] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open Fullscreen
            </a>
          </div>
        </div>

        {/* Live WebRTC Stage */}
        <div className="rounded-3xl border border-[#f7b8cc]/25 bg-[#0e0a10] overflow-hidden shadow-2xl">
          <div className="px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#918990] bg-[#141117]">
            <span className="inline-flex items-center gap-2 text-[#faf7f8]">
              <Video className="w-3.5 h-3.5 text-[#f7b8cc]" />
              Same shared room for Host ({PROFILE.email}) &amp; Guest — zero login required
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#f7b8cc]">
              <ShieldCheck className="w-3.5 h-3.5" /> Direct P2P Media
            </span>
          </div>

          <div className="w-full h-[74vh] min-h-[520px] bg-[#0b0a0d]">
            <iframe
              key={activeSrc}
              src={activeSrc}
              title={`Meeting room ${safeRoom}`}
              className="w-full h-full border-0"
              allow="camera; microphone; speaker-selection; display-capture; fullscreen; clipboard-read; clipboard-write; web-share; autoplay; picture-in-picture; screen-wake-lock"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
