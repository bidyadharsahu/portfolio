'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  Clock,
  Download,
  ExternalLink,
  Globe,
  Video,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { PROFILE } from '@/lib/portfolio-data';
import { dispatchEmailFallbackIfNeeded } from '@/lib/notify-client';
import type { MeetingBookingRecord, MeetingSlot } from '@/lib/types';

const MEETING_TYPES = [
  {
    id: 'discovery' as const,
    duration: 15,
    title: '15 Min Discovery',
    desc: 'Quick vibe check, scope alignment, and instant ballpark estimate.',
  },
  {
    id: 'architecture' as const,
    duration: 30,
    title: '30 Min Tech Architecture',
    desc: 'Deep dive into stack, AWS/cloud, smart contracts, or WebAR requirements.',
  },
  {
    id: 'kickoff' as const,
    duration: 45,
    title: '45 Min Product Roadmap',
    desc: 'Milestone breakdown, sprint schedule, and full build kickoff.',
  },
];

const FOCUS_AREAS = [
  'Full-Stack Web',
  'Cloud / AWS',
  'Blockchain / Web3',
  'WebAR / 3D',
  'Mobile App',
  'Tech Audit',
];

function getUpcomingDays(count = 14) {
  const days: { dateStr: string; weekday: string; dayNum: string; month: string }[] = [];
  const cursor = new Date();
  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      // Skip Sundays
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      days.push({
        dateStr: `${y}-${m}-${d}`,
        weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d,
        month: cursor.toLocaleDateString('en-US', { month: 'short' }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function formatSlotInLocalTz(dateStr: string, istTime: string, localTz: string): string {
  try {
    const dt = new Date(`${dateStr}T${istTime}:00+05:30`);
    return dt.toLocaleTimeString('en-US', {
      timeZone: localTz,
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return istTime;
  }
}

export default function BookMeetingPage() {
  const upcomingDays = useMemo(() => getUpcomingDays(12), []);
  const [selectedDate, setSelectedDate] = useState(upcomingDays[0].dateStr);
  const [slots, setSlots] = useState<MeetingSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);

  const [meetingType, setMeetingType] = useState<'discovery' | 'architecture' | 'kickoff'>('architecture');
  const [selectedTime, setSelectedTime] = useState('');
  const [localTz, setLocalTz] = useState('Asia/Kolkata');
  const [projectFocus, setProjectFocus] = useState<string[]>(['Full-Stack Web']);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [confirmed, setConfirmed] = useState<{
    booking: MeetingBookingRecord;
    icsContent: string;
    googleCalendarUrl: string;
  } | null>(null);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) setLocalTz(tz);
    } catch {
      // Keep default IST
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    setSelectedTime('');

    fetch(`/api/meetings?date=${selectedDate}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const list: MeetingSlot[] = data.slots || [];
        setSlots(list);
        const firstOpen = list.find((s) => s.available);
        if (firstOpen) setSelectedTime(firstOpen.time);
      })
      .catch(() => {
        if (active) setSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  const toggleFocus = (item: string) => {
    setProjectFocus((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const selectedMeta = MEETING_TYPES.find((m) => m.id === meetingType) || MEETING_TYPES[1];

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) {
      toast.error('Please pick an open time slot.');
      return;
    }
    if (!name.trim() || !email.trim()) {
      toast.error('Please enter your name and email.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          meetingType,
          durationMinutes: selectedMeta.duration,
          date: selectedDate,
          time: selectedTime,
          timezone: localTz,
          projectFocus,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not schedule that slot.');
        // Refresh availability
        const refresh = await fetch(`/api/meetings?date=${selectedDate}`);
        const refreshData = await refresh.json();
        setSlots(refreshData.slots || []);
        setSubmitting(false);
        return;
      }

      await dispatchEmailFallbackIfNeeded(
        data.emailSent,
        `New Call Booked [${data.booking.id}]: ${data.booking.name} (${data.booking.date} @ ${data.booking.time} IST)`,
        {
          Reference: data.booking.id,
          Name: data.booking.name,
          Email: data.booking.email,
          Phone: data.booking.phone || 'Not provided',
          Format: `${selectedMeta.title} (${data.booking.durationMinutes}m)`,
          Date_IST: `${data.booking.date} at ${data.booking.time} IST`,
          Visitor_Timezone: data.booking.timezone,
          Focus: (data.booking.projectFocus || []).join(', ') || 'General',
          Meeting_Link: data.booking.meetUrl,
          Google_Calendar: data.booking.googleCalendarUrl,
          Agenda: data.booking.notes || 'None provided',
        }
      );

      setConfirmed(data);
      toast.success('Meeting slot confirmed!');
    } catch {
      toast.error('Network error while booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadIcs = () => {
    if (!confirmed) return;
    const blob = new Blob([confirmed.icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bidyadhar-call-${confirmed.booking.date}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-32 pb-24 relative z-10">
      <div className="pm-container space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f7b8cc]">
              Live Scheduler // Zero Back-and-Forth
            </p>
            <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[1.04]">
              Book a direct call.
            </h1>
            <p className="text-base sm:text-lg text-[var(--pm-muted)]">
              Pick a slot in your timezone, receive an instant calendar invite, and talk straight
              with the engineer building your product.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-mono text-[#f7b8cc] hover:underline w-fit"
          >
            Prefer async? Fill the 5-step Project Brief <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {confirmed ? (
          /* CONFIRMED BOOKING TICKET */
          <div className="rounded-3xl border border-[#f7b8cc]/40 bg-gradient-to-br from-[#3d0a19] via-[#17111a] to-[#0b0a0d] p-8 sm:p-12 text-[#faf7f8] max-w-3xl space-y-8 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f7b8cc] text-[#14090e] font-mono text-xs font-bold">
                <Check className="w-4 h-4" /> CONFIRMED • REF {confirmed.booking.id}
              </span>
              <span className="font-mono text-xs text-[#f7b8cc]">
                {confirmed.booking.durationMinutes} MIN VIDEO CALL
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">
                You&apos;re booked, {confirmed.booking.name}.
              </h2>
              <p className="text-[#cbc4c9]">
                Calendar details are ready below. Add it directly to your Google Calendar or
                download the .ics invite.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-black/30 p-5 text-sm">
              <div>
                <p className="font-mono text-[11px] text-[#f7b8cc] uppercase">Date &amp; IST Time</p>
                <p className="font-medium mt-1">
                  {confirmed.booking.date} • {confirmed.booking.time} IST
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#f7b8cc] uppercase">
                  Your Local Time ({localTz})
                </p>
                <p className="font-medium mt-1">
                  {formatSlotInLocalTz(
                    confirmed.booking.date,
                    confirmed.booking.time,
                    localTz
                  )}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#f7b8cc] uppercase">Guest Email</p>
                <p className="font-medium mt-1">{confirmed.booking.email}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#f7b8cc] uppercase">Host</p>
                <p className="font-medium mt-1">{PROFILE.email}</p>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-white/10">
                <p className="font-mono text-[11px] text-[#f7b8cc] uppercase">Live Video Room (Shared Link)</p>
                <a
                  href={confirmed.booking.meetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs underline text-[#faf7f8] hover:text-[#f7b8cc] break-all mt-1 inline-block"
                >
                  {confirmed.booking.meetUrl}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={confirmed.booking.meetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] transition-colors"
              >
                <Video className="w-4 h-4" /> Join Video Room
              </a>
              <a
                href={confirmed.googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-sm font-medium hover:border-[#f7b8cc] transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Add to Google Calendar
              </a>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-sm font-medium hover:border-[#f7b8cc] transition-colors"
              >
                <Download className="w-4 h-4" /> Download .ics Invite
              </button>
              <a
                href={confirmed.booking.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-sm font-medium hover:border-[#f7b8cc] transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Notify on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  setNotes('');
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm text-[#cbc4c9] hover:text-white transition-colors"
              >
                Book another slot
              </button>
            </div>
          </div>
        ) : (
          /* LIVE SCHEDULER GRID */
          <form
            onSubmit={handleBook}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Meeting Format, Date Strip & Live Slot Picker */}
            <div className="lg:col-span-6 space-y-8 rounded-3xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 sm:p-8">
              {/* Format */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7b8cc]">
                  01 / Call Format
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {MEETING_TYPES.map((type) => {
                    const active = meetingType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setMeetingType(type.id)}
                        className={`text-left rounded-2xl p-4 border transition-all ${
                          active
                            ? 'bg-[#6b122b] border-[#f7b8cc] text-[#faf7f8] shadow-lg'
                            : 'border-[var(--pm-border)] bg-white/[0.02] hover:border-[#f7b8cc]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
                          <span className={active ? 'text-[#f7b8cc]' : 'text-[var(--pm-muted)]'}>
                            {type.duration}m
                          </span>
                          <Video className="w-3.5 h-3.5" />
                        </div>
                        <p className="text-sm font-semibold leading-snug">{type.title}</p>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[var(--pm-muted)]">{selectedMeta.desc}</p>
              </div>

              {/* Date Strip */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7b8cc]">
                    02 / Select Date
                  </p>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--pm-muted)]">
                    <CalendarIcon className="w-3.5 h-3.5" /> Mon – Sat
                  </span>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {upcomingDays.map((d) => {
                    const active = selectedDate === d.dateStr;
                    return (
                      <button
                        key={d.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(d.dateStr)}
                        className={`rounded-xl py-2.5 px-2 border text-center transition-all ${
                          active
                            ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e] font-semibold'
                            : 'border-[var(--pm-border)] bg-white/[0.02] hover:border-[#f7b8cc]/50'
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase opacity-75">{d.weekday}</p>
                        <p className="text-base font-semibold leading-tight mt-0.5">{d.dayNum}</p>
                        <p className="font-mono text-[10px] opacity-70">{d.month}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7b8cc]">
                    03 / Open Slots
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--pm-muted)]">
                    <Globe className="w-3.5 h-3.5 text-[#f7b8cc]" /> {localTz}
                  </span>
                </div>

                {loadingSlots ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div
                        key={n}
                        className="h-14 rounded-xl bg-white/5 animate-pulse border border-[var(--pm-border)]"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {slots.map((slot) => {
                      const active = selectedTime === slot.time;
                      const localPreview = formatSlotInLocalTz(selectedDate, slot.time, localTz);
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`rounded-xl px-3 py-2.5 border text-left transition-all ${
                            !slot.available
                              ? 'opacity-35 cursor-not-allowed border-[var(--pm-border)] line-through'
                              : active
                              ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e]'
                              : 'border-[var(--pm-border)] bg-white/[0.02] hover:border-[#f7b8cc]/60'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-semibold">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{localPreview}</span>
                          </div>
                          <p className="font-mono text-[10px] opacity-75 mt-0.5">{slot.label}</p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Webcros Underline Input Form */}
            <div className="lg:col-span-6 rounded-3xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 sm:p-8 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f7b8cc]">
                04 / Your Details
              </p>

              <div>
                <div className="flex justify-end">
                  <label htmlFor="book-name" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                    Name *
                  </label>
                </div>
                <input
                  id="book-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="wc-input"
                />
              </div>

              <div>
                <div className="flex justify-end">
                  <label htmlFor="book-email" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                    Email Address *
                  </label>
                </div>
                <input
                  id="book-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="wc-input"
                />
              </div>

              <div>
                <div className="flex justify-end">
                  <label htmlFor="book-phone" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                    Phone / WhatsApp (Optional)
                  </label>
                </div>
                <input
                  id="book-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="wc-input"
                />
              </div>

              <div className="space-y-2.5 pt-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                  Focus Area
                </p>
                <div className="flex flex-wrap gap-2">
                  {FOCUS_AREAS.map((area) => {
                    const active = projectFocus.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleFocus(area)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all ${
                          active
                            ? 'bg-[#6b122b] border-[#f7b8cc] text-[#faf7f8]'
                            : 'border-[var(--pm-border)] text-[var(--pm-muted)] hover:border-[#f7b8cc]/50'
                        }`}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex justify-end">
                  <label htmlFor="book-notes" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                    Meeting Agenda
                  </label>
                </div>
                <textarea
                  id="book-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share links, goals, or questions we should cover..."
                  className="wc-input resize-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting || !selectedTime}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] disabled:opacity-50 transition-colors"
                >
                  {submitting ? 'Confirming...' : 'Confirm Meeting Slot'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="font-mono text-[11px] text-[var(--pm-muted)]">
                  Instant .ics + Google Calendar invite
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
