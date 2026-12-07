import fs from 'fs';
import os from 'os';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import type { MeetingBookingPayload, MeetingBookingRecord, MeetingSlot } from './types';
import { PROFILE } from './portfolio-data';

export const BASE_IST_SLOTS = [
  { time: '10:00', label: '10:00 AM IST' },
  { time: '11:30', label: '11:30 AM IST' },
  { time: '14:00', label: '02:00 PM IST' },
  { time: '16:00', label: '04:00 PM IST' },
  { time: '18:30', label: '06:30 PM IST' },
  { time: '20:30', label: '08:30 PM IST' },
];

const BOOKINGS_FILE = path.join(os.tmpdir(), 'bidyadhar-portfolio-bookings.json');
const BRIEFS_FILE = path.join(os.tmpdir(), 'bidyadhar-portfolio-briefs.json');

interface GlobalBookingCache {
  bookings?: MeetingBookingRecord[];
  briefs?: Record<string, unknown>[];
}

const g = globalThis as unknown as { __bsPortfolioStore?: GlobalBookingCache };
if (!g.__bsPortfolioStore) {
  g.__bsPortfolioStore = {};
}

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url === 'your-supabase-url' || url.includes('placeholder')) {
    return null;
  }
  return createClient(url, key);
}

function readLocalJson<T>(filePath: string): T[] {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // Ignore fs read errors on constrained environments
  }
  return [];
}

function writeLocalJson<T>(filePath: string, items: T[]): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf8');
  } catch {
    // Ignore fs write errors; memory store still remains active
  }
}

export function istDateTimeToUtcDate(dateStr: string, timeStr: string): Date {
  return new Date(`${dateStr}T${timeStr}:00+05:30`);
}

function toIcsTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildMeetUrl(bookingId: string): string {
  const configured = process.env.NEXT_PUBLIC_MEETING_LINK;
  if (configured && configured.startsWith('http')) {
    return configured;
  }
  return `https://meet.jit.si/bidyadhar-sahu-${bookingId.toLowerCase()}`;
}

export function buildWhatsappUrl(booking: {
  id: string;
  name: string;
  date: string;
  time: string;
  durationMinutes: number;
  projectFocus: string[];
  meetUrl: string;
}): string {
  const text = [
    `Hi Bidyadhar, I booked a ${booking.durationMinutes}m strategy call (${booking.id}).`,
    `Slot: ${booking.date} at ${booking.time} IST`,
    `Focus: ${booking.projectFocus.join(', ') || 'General'}`,
    `Meet Room: ${booking.meetUrl}`,
  ].join('\n');
  return `https://wa.me/917205211669?text=${encodeURIComponent(text)}`;
}

export function buildGoogleCalendarUrl(booking: {
  id: string;
  name: string;
  email: string;
  meetingType: string;
  durationMinutes: number;
  date: string;
  time: string;
  notes: string;
  meetUrl: string;
}): string {
  const start = istDateTimeToUtcDate(booking.date, booking.time);
  const end = new Date(start.getTime() + booking.durationMinutes * 60_000);
  const titleMap: Record<string, string> = {
    discovery: 'Quick Discovery Call',
    architecture: 'Technical Architecture & Scope',
    kickoff: 'Product Kickoff Session',
  };
  const title = `${titleMap[booking.meetingType] || 'Strategy Call'} — Bidyadhar Sahu × ${booking.name}`;
  const details = [
    `Booking Ref: ${booking.id}`,
    `Video Room: ${booking.meetUrl}`,
    `Guest: ${booking.name} (${booking.email})`,
    booking.notes ? `Agenda: ${booking.notes}` : '',
    `Host: Bidyadhar Sahu (${PROFILE.email})`,
  ]
    .filter(Boolean)
    .join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toIcsTimestamp(start)}/${toIcsTimestamp(end)}`,
    details,
    location: booking.meetUrl,
    add: PROFILE.email,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(booking: {
  id: string;
  name: string;
  date: string;
  time: string;
  durationMinutes: number;
  notes?: string;
  meetUrl?: string;
}): string {
  const start = istDateTimeToUtcDate(booking.date, booking.time);
  const end = new Date(start.getTime() + booking.durationMinutes * 60_000);
  const title = `Strategy Call — Bidyadhar Sahu x ${booking.name}`;
  const meetUrl = booking.meetUrl || buildMeetUrl(booking.id);
  const cleanNotes = (booking.notes || 'Project discussion').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bidyadhar Sahu Portfolio//Meeting Scheduler//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${booking.id}@bidyadharsahu.tech`,
    `DTSTAMP:${toIcsTimestamp(new Date())}`,
    `DTSTART:${toIcsTimestamp(start)}`,
    `DTEND:${toIcsTimestamp(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:Booking Ref: ${booking.id}\\nVideo Room: ${meetUrl}\\nAgenda: ${cleanNotes}\\nHost: ${PROFILE.email}`,
    `LOCATION:${meetUrl}`,
    `URL:${meetUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export async function getBookedTimesForDate(dateStr: string): Promise<Set<string>> {
  const booked = new Set<string>();

  if (!g.__bsPortfolioStore!.bookings) {
    g.__bsPortfolioStore!.bookings = readLocalJson<MeetingBookingRecord>(BOOKINGS_FILE);
  }
  for (const item of g.__bsPortfolioStore!.bookings) {
    if (item.date === dateStr) {
      booked.add(item.time);
    }
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const startOfDay = `${dateStr}T00:00:00+05:30`;
      const endOfDay = `${dateStr}T23:59:59+05:30`;
      const { data } = await supabase
        .from('calendar_events')
        .select('start_time')
        .eq('event_type', 'meeting')
        .gte('start_time', startOfDay)
        .lte('start_time', endOfDay);

      if (data) {
        for (const row of data) {
          const dt = new Date(row.start_time);
          const ist = new Date(dt.getTime() + 5.5 * 3600_000);
          const hh = String(ist.getUTCHours()).padStart(2, '0');
          const mm = String(ist.getUTCMinutes()).padStart(2, '0');
          booked.add(`${hh}:${mm}`);
        }
      }
    } catch {
      // Fall back cleanly to local store
    }
  }

  return booked;
}

export async function getSlotsForDate(dateStr: string): Promise<MeetingSlot[]> {
  const booked = await getBookedTimesForDate(dateStr);
  const now = new Date();

  return BASE_IST_SLOTS.map((slot) => {
    const slotDate = istDateTimeToUtcDate(dateStr, slot.time);
    const isPast = slotDate.getTime() <= now.getTime() + 15 * 60_000;
    return {
      time: slot.time,
      label: slot.label,
      available: !booked.has(slot.time) && !isPast,
    };
  });
}

async function sendResendEmail(subject: string, html: string, replyTo?: string, ccEmail?: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const toEmail = process.env.BOOKING_NOTIFY_EMAIL || PROFILE.email;
  const recipients = ccEmail && ccEmail !== toEmail ? [toEmail, ccEmail] : [toEmail];

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Bidyadhar Portfolio <onboarding@resend.dev>',
        to: recipients,
        reply_to: replyTo || toEmail,
        subject,
        html,
      }),
    });
  } catch {
    // Email notification is best-effort
  }
}

export async function createMeetingBooking(
  payload: MeetingBookingPayload
): Promise<{ booking?: MeetingBookingRecord; error?: string; status: number }> {
  const slots = await getSlotsForDate(payload.date);
  const match = slots.find((s) => s.time === payload.time);
  if (!match) {
    return { error: 'Invalid time slot selected.', status: 400 };
  }
  if (!match.available) {
    return { error: 'That time slot is no longer available. Please choose another slot.', status: 409 };
  }

  const id = `BS-${Date.now().toString(36).toUpperCase()}`;
  const meetUrl = buildMeetUrl(id);
  const googleCalendarUrl = buildGoogleCalendarUrl({ ...payload, id, meetUrl });
  const whatsappUrl = buildWhatsappUrl({
    id,
    name: payload.name,
    date: payload.date,
    time: payload.time,
    durationMinutes: payload.durationMinutes,
    projectFocus: payload.projectFocus,
    meetUrl,
  });

  const record: MeetingBookingRecord = {
    ...payload,
    id,
    createdAt: new Date().toISOString(),
    googleCalendarUrl,
    meetUrl,
    whatsappUrl,
    status: 'confirmed',
  };

  if (!g.__bsPortfolioStore!.bookings) {
    g.__bsPortfolioStore!.bookings = readLocalJson<MeetingBookingRecord>(BOOKINGS_FILE);
  }
  g.__bsPortfolioStore!.bookings.push(record);
  writeLocalJson(BOOKINGS_FILE, g.__bsPortfolioStore!.bookings);

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const start = istDateTimeToUtcDate(payload.date, payload.time);
      const end = new Date(start.getTime() + payload.durationMinutes * 60_000);
      await supabase.from('calendar_events').insert({
        title: `${payload.meetingType.toUpperCase()} Call: ${payload.name}`,
        description: `Ref: ${id} | Email: ${payload.email} | Focus: ${payload.projectFocus.join(', ')} | Notes: ${payload.notes}`,
        event_type: 'meeting',
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        meet_link: meetUrl,
        is_public: false,
      });
    } catch {
      // Keep local confirmation intact
    }
  }

  await sendResendEmail(
    `New Meeting Booked: ${payload.name} (${payload.date} @ ${payload.time} IST)`,
    `<div style="font-family:sans-serif;line-height:1.6;color:#14090e">
      <h2>New Portfolio Meeting Scheduled</h2>
      <p><strong>Reference:</strong> ${id}</p>
      <p><strong>Guest:</strong> ${payload.name} (${payload.email})</p>
      <p><strong>When:</strong> ${payload.date} at ${payload.time} IST (${payload.durationMinutes} min)</p>
      <p><strong>Video Room:</strong> <a href="${meetUrl}">${meetUrl}</a></p>
      <p><strong>Focus:</strong> ${payload.projectFocus.join(', ') || 'General'}</p>
      <p><strong>Notes:</strong> ${payload.notes || '—'}</p>
      <p><a href="${googleCalendarUrl}">Add to Google Calendar</a></p>
    </div>`,
    payload.email,
    payload.email
  );

  return { booking: record, status: 201 };
}

export async function saveProjectBrief(brief: {
  name: string;
  email: string;
  phone?: string;
  services: string[];
  timeline: string;
  budget: string;
  message: string;
}) {
  const id = `BR-${Date.now().toString(36).toUpperCase()}`;
  const entry = {
    ...brief,
    id,
    createdAt: new Date().toISOString(),
  };

  if (!g.__bsPortfolioStore!.briefs) {
    g.__bsPortfolioStore!.briefs = readLocalJson<Record<string, unknown>>(BRIEFS_FILE);
  }
  g.__bsPortfolioStore!.briefs.push(entry);
  writeLocalJson(BRIEFS_FILE, g.__bsPortfolioStore!.briefs);

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('feedback').insert({
        name: `${brief.name} (${brief.email})`,
        rating: 5,
        website_rating: 5,
        work_rating: 5,
        message: `[BRIEF ${id}] Services: ${brief.services.join(', ')} | Timeline: ${brief.timeline} | Budget: ${brief.budget} | Phone: ${brief.phone || 'N/A'} | Details: ${brief.message}`,
      });
    } catch {
      // Non-fatal fallback
    }
  }

  await sendResendEmail(
    `New Project Brief [${id}]: ${brief.name}`,
    `<div style="font-family:sans-serif;line-height:1.6;color:#14090e">
      <h2>New Project Brief Received</h2>
      <p><strong>Ref:</strong> ${id}</p>
      <p><strong>Client:</strong> ${brief.name} (${brief.email})</p>
      <p><strong>Phone:</strong> ${brief.phone || 'Not provided'}</p>
      <p><strong>Services:</strong> ${brief.services.join(', ')}</p>
      <p><strong>Timeline:</strong> ${brief.timeline}</p>
      <p><strong>Budget:</strong> ${brief.budget}</p>
      <p><strong>Details:</strong> ${brief.message}</p>
    </div>`,
    brief.email,
    brief.email
  );

  return entry;
}
