'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Download, ExternalLink, MessageSquare, Video, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { dispatchEmailFallbackIfNeeded } from '@/lib/notify-client';
import type { MeetingBookingRecord, MeetingSlot } from '@/lib/types';

function getNextDays(count = 6) {
  const days: { dateStr: string; label: string; day: string }[] = [];
  const d = new Date();
  while (days.length < count) {
    if (d.getDay() !== 0) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      days.push({
        dateStr: `${y}-${m}-${day}`,
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        day: `${day} ${d.toLocaleDateString('en-US', { month: 'short' })}`,
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export default function QuickBookModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const days = useMemo(() => getNextDays(6), []);
  const [date, setDate] = useState(days[0].dateStr);
  const [slots, setSlots] = useState<MeetingSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState('');
  const [meetingType, setMeetingType] = useState<'discovery' | 'architecture'>('architecture');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<MeetingBookingRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    setTime('');
    fetch(`/api/meetings?date=${date}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const list: MeetingSlot[] = data.slots || [];
        setSlots(list);
        const first = list.find((s) => s.available);
        if (first) setTime(first.time);
      })
      .catch(() => {
        if (active) setSlots([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [date, open]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) {
      toast.error('Please pick an open time slot.');
      return;
    }
    setSubmitting(true);
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
      const res = await fetch('/api/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          meetingType,
          durationMinutes: meetingType === 'discovery' ? 15 : 30,
          date,
          time,
          timezone: tz,
          projectFocus: ['Portfolio Inquiry'],
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not confirm slot.');
        setSubmitting(false);
        return;
      }
      await dispatchEmailFallbackIfNeeded(
        data.emailSent,
        `New Quick Call [${data.booking.id}]: ${data.booking.name} (${data.booking.date} @ ${data.booking.time} IST)`,
        {
          Reference: data.booking.id,
          Name: data.booking.name,
          Email: data.booking.email,
          Format: `${meetingType === 'discovery' ? '15 Min Discovery' : '30 Min Architecture'}`,
          Date_IST: `${data.booking.date} at ${data.booking.time} IST`,
          Visitor_Timezone: data.booking.timezone,
          Meeting_Link: data.booking.meetUrl,
          Google_Calendar: data.booking.googleCalendarUrl,
          Notes: data.booking.notes || 'None provided',
        }
      );

      setConfirmed(data.booking);
      toast.success('Call confirmed!');
    } catch {
      toast.error('Network error while booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const icsDownloadUrl = confirmed
    ? `/api/meetings/ics?id=${encodeURIComponent(confirmed.id)}&name=${encodeURIComponent(
        confirmed.name
      )}&date=${confirmed.date}&time=${confirmed.time}&duration=${confirmed.durationMinutes}&meet=${encodeURIComponent(
        confirmed.meetUrl
      )}&notes=${encodeURIComponent(confirmed.notes || '')}`
    : '#';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent="true"
          className="fixed inset-0 z-[920] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overscroll-contain"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Book a call with Bidyadhar Sahu"
            data-lenis-prevent="true"
            className="w-full max-w-xl rounded-3xl border border-[#f7b8cc]/30 bg-[#141117] text-[#faf7f8] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto overscroll-contain"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-gradient-to-r from-[#3d0a19]/70 to-transparent">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f7b8cc]">
                  Direct Engineer Call
                </p>
                <h2 className="text-xl font-medium tracking-tight mt-0.5">
                  Lock a live slot in 30 seconds
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-[#f7b8cc] hover:text-[#14090e] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="p-6 sm:p-7 space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7b8cc] text-[#14090e] font-mono text-xs font-bold">
                  <Check className="w-3.5 h-3.5" /> CONFIRMED • {confirmed.id}
                </span>

                <div>
                  <h3 className="text-2xl font-medium">See you soon, {confirmed.name}.</h3>
                  <p className="text-sm text-[#918990] mt-1">
                    {confirmed.date} • {confirmed.time} IST ({confirmed.durationMinutes} min video call)
                  </p>
                </div>

                <div className="rounded-2xl border border-[#f7b8cc]/25 bg-[#0b0a0d] p-4 space-y-2 text-xs font-mono">
                  <p className="text-[#f7b8cc]">SHARED VIDEO ROOM READY</p>
                  <a
                    href={confirmed.meetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#faf7f8] underline break-all hover:text-[#f7b8cc]"
                  >
                    {confirmed.meetUrl}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={confirmed.meetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-xs font-semibold hover:bg-white transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" /> Join Video Room
                  </a>
                  <a
                    href={confirmed.googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-xs font-medium hover:border-[#f7b8cc] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Google Calendar
                  </a>
                  <a
                    href={icsDownloadUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-xs font-medium hover:border-[#f7b8cc] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> .ics Invite
                  </a>
                  <a
                    href={confirmed.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-xs font-medium hover:border-[#f7b8cc] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Ping WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="p-6 sm:p-7 space-y-5">
                {/* Call duration */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'discovery' as const, label: '15 Min Discovery' },
                    { id: 'architecture' as const, label: '30 Min Architecture' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setMeetingType(t.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border text-xs font-medium transition-all ${
                        meetingType === t.id
                          ? 'bg-[#6b122b] border-[#f7b8cc] text-[#faf7f8]'
                          : 'border-white/10 bg-white/[0.02] text-[#918990] hover:border-[#f7b8cc]/45'
                      }`}
                    >
                      <span>{t.label}</span>
                      <Video className="w-3.5 h-3.5 text-[#f7b8cc]" />
                    </button>
                  ))}
                </div>

                {/* Date strip */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {days.map((d) => (
                    <button
                      key={d.dateStr}
                      type="button"
                      onClick={() => setDate(d.dateStr)}
                      className={`py-2 px-1.5 rounded-xl border text-center transition-all ${
                        date === d.dateStr
                          ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e] font-semibold'
                          : 'border-white/10 bg-white/[0.02] hover:border-[#f7b8cc]/50'
                      }`}
                    >
                      <p className="font-mono text-[10px] uppercase opacity-75">{d.label}</p>
                      <p className="text-xs mt-0.5">{d.day}</p>
                    </button>
                  ))}
                </div>

                {/* Time slots */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {loading
                    ? [1, 2, 3].map((n) => (
                        <div key={n} className="h-10 rounded-xl bg-white/5 animate-pulse" />
                      ))
                    : slots.map((s) => (
                        <button
                          key={s.time}
                          type="button"
                          disabled={!s.available}
                          onClick={() => setTime(s.time)}
                          className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-mono transition-all ${
                            !s.available
                              ? 'opacity-30 line-through cursor-not-allowed border-white/10'
                              : time === s.time
                              ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e] font-bold'
                              : 'border-white/12 hover:border-[#f7b8cc]/60'
                          }`}
                        >
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>{s.label}</span>
                        </button>
                      ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    className="wc-input text-sm"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address *"
                    className="wc-input text-sm"
                  />
                </div>

                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Quick topic (optional — e.g. SaaS MVP, AWS, WebAR)"
                  className="wc-input text-sm"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Link
                    href="/book"
                    onClick={onClose}
                    className="font-mono text-xs text-[#918990] hover:text-[#f7b8cc] transition-colors"
                  >
                    Open full scheduler →
                  </Link>
                  <button
                    type="submit"
                    disabled={submitting || !time}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f7b8cc] text-[#14090e] text-xs font-semibold hover:bg-white disabled:opacity-50 transition-colors"
                  >
                    {submitting ? 'Confirming...' : 'Confirm Call'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
