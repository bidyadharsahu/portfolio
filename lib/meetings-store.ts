import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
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

export function buildRoomSlug(bookingId: string, seed = ''): string {
  const token = crypto
    .createHash('sha256')
    .update(`${bookingId}:${seed}:${PROFILE.email}`)
    .digest('hex')
    .slice(0, 8);
  const cleanId = bookingId.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^bs/, '');
  return `bs-${cleanId || 'call'}-${token}`;
}

export function buildMeetUrl(bookingId?: string, siteOrigin?: string, seed = ''): string {
  const configured =
    process.env.GOOGLE_MEET_LINK?.trim() || process.env.NEXT_PUBLIC_MEETING_LINK?.trim();
  if (configured && configured.startsWith('http')) {
    return configured;
  }
  const base = (siteOrigin || process.env.NEXT_PUBLIC_SITE_URL || 'https://bidyadhar.me').replace(
    /\/$/,
    ''
  );
  const room = buildRoomSlug(bookingId || 'session', seed);
  return `${base}/meet/${room}`;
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
    `Meet Link: ${booking.meetUrl}`,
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
    `Google Meet: ${booking.meetUrl}`,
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
  const meetUrl = booking.meetUrl || buildMeetUrl();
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
    `DESCRIPTION:Booking Ref: ${booking.id}\\nGoogle Meet: ${meetUrl}\\nAgenda: ${cleanNotes}\\nHost: ${PROFILE.email}`,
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface NotificationOptions {
  subject: string;
  html: string;
  plainSummary: string;
  replyTo?: string;
  guestEmail?: string;
  guestSubject?: string;
  guestHtml?: string;
  icsAttachment?: { filename: string; content: string };
}

async function notifyPortfolioOwner(
  opts: NotificationOptions
): Promise<{ emailSent: boolean; emailProvider: string | null }> {
  const toEmail = process.env.BOOKING_NOTIFY_EMAIL || PROFILE.email;
  let emailSent = false;
  let emailProvider: string | null = null;

  // Fire optional chat/automation webhook (Discord/Slack/Zapier/n8n) if configured
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL;
  if (webhookUrl && webhookUrl.startsWith('http')) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: opts.plainSummary, text: opts.plainSummary }),
      });
    } catch {
      // Non-fatal webhook failure
    }
  }

  // 1. Direct Gmail SMTP via App Password (delivers directly to sahubdhar@gmail.com + guest .ics)
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
  const gmailUser = (process.env.GMAIL_USER || PROFILE.email).trim();
  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: gmailUser, pass: gmailPass },
      });

      const attachments = opts.icsAttachment
        ? [
            {
              filename: opts.icsAttachment.filename,
              content: opts.icsAttachment.content,
              contentType: 'text/calendar; charset=utf-8; method=PUBLISH',
            },
          ]
        : undefined;

      await transporter.sendMail({
        from: `Bidyadhar Portfolio <${gmailUser}>`,
        to: toEmail,
        replyTo: opts.replyTo || toEmail,
        subject: opts.subject,
        html: opts.html,
        attachments,
      });

      if (opts.guestEmail && opts.guestEmail !== toEmail && opts.guestHtml && opts.guestSubject) {
        await transporter.sendMail({
          from: `Bidyadhar Sahu <${gmailUser}>`,
          to: opts.guestEmail,
          replyTo: toEmail,
          subject: opts.guestSubject,
          html: opts.guestHtml,
          attachments,
        });
      }

      emailSent = true;
      emailProvider = 'gmail-smtp';
    } catch {
      // Fall through cleanly to next configured provider
    }
  }

  // 2. Resend API (fallback or primary if RESEND_API_KEY is configured)
  const resendKey = process.env.RESEND_API_KEY;
  if (!emailSent && resendKey) {
    try {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL || 'Bidyadhar Portfolio <onboarding@resend.dev>';
      const attachments = opts.icsAttachment
        ? [
            {
              filename: opts.icsAttachment.filename,
              content: Buffer.from(opts.icsAttachment.content, 'utf8').toString('base64'),
            },
          ]
        : undefined;

      const ownerRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [toEmail],
          reply_to: opts.replyTo || toEmail,
          subject: opts.subject,
          html: opts.html,
          ...(attachments ? { attachments } : {}),
        }),
      });

      if (ownerRes.ok) {
        emailSent = true;
        emailProvider = 'resend';
      }
    } catch {
      // Fall through cleanly
    }
  }

  // 3. Web3Forms server key if configured
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (!emailSent && web3Key) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: opts.subject,
          from_name: 'Bidyadhar Portfolio',
          replyto: opts.replyTo || toEmail,
          message: opts.plainSummary,
        }),
      });
      if (w3Res.ok) {
        emailSent = true;
        emailProvider = 'web3forms';
      }
    } catch {
      // Handled by client-side FormSubmit fallback
    }
  }

  return { emailSent, emailProvider };
}

export async function createMeetingBooking(
  payload: MeetingBookingPayload,
  siteOrigin?: string
): Promise<{
  booking?: MeetingBookingRecord;
  emailSent?: boolean;
  emailProvider?: string | null;
  error?: string;
  status: number;
}> {
  const slots = await getSlotsForDate(payload.date);
  const match = slots.find((s) => s.time === payload.time);
  if (!match) {
    return { error: 'Invalid time slot selected.', status: 400 };
  }
  if (!match.available) {
    return { error: 'That time slot is no longer available. Please choose another slot.', status: 409 };
  }

  const id = `BS-${Date.now().toString(36).toUpperCase()}`;
  const meetUrl = buildMeetUrl(id, siteOrigin, `${payload.date}:${payload.time}:${payload.email}`);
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

  const icsContent = buildIcsContent(record);
  const focusLabel = payload.projectFocus.join(', ') || 'General';
  const { emailSent, emailProvider } = await notifyPortfolioOwner({
    subject: `New Meeting Booked [${id}]: ${payload.name} (${payload.date} @ ${payload.time} IST)`,
    replyTo: payload.email,
    guestEmail: payload.email,
    guestSubject: `Call Confirmed with Bidyadhar Sahu — ${payload.date} @ ${payload.time} IST`,
    icsAttachment: { filename: `bidyadhar-call-${payload.date}.ics`, content: icsContent },
    plainSummary: [
      `New Portfolio Call Scheduled (${id})`,
      `Guest: ${payload.name} (${payload.email})`,
      payload.phone ? `Phone: ${payload.phone}` : null,
      `When: ${payload.date} at ${payload.time} IST (${payload.durationMinutes} min, client tz: ${payload.timezone})`,
      `Type: ${payload.meetingType}`,
      `Focus: ${focusLabel}`,
      `Meeting Link: ${meetUrl}`,
      `Agenda: ${payload.notes || 'None provided'}`,
    ]
      .filter(Boolean)
      .join('\n'),
    html: `<div style="font-family:sans-serif;line-height:1.6;color:#14090e">
      <h2>New Portfolio Meeting Scheduled</h2>
      <p><strong>Reference:</strong> ${escapeHtml(id)}</p>
      <p><strong>Guest:</strong> ${escapeHtml(payload.name)} (${escapeHtml(payload.email)})</p>
      <p><strong>Phone:</strong> ${escapeHtml(payload.phone || 'Not provided')}</p>
      <p><strong>When:</strong> ${escapeHtml(payload.date)} at ${escapeHtml(payload.time)} IST (${payload.durationMinutes} min · ${escapeHtml(payload.timezone)})</p>
      <p><strong>Join Same Meeting Room:</strong> <a href="${escapeHtml(meetUrl)}">${escapeHtml(meetUrl)}</a></p>
      <p><strong>Focus:</strong> ${escapeHtml(focusLabel)}</p>
      <p><strong>Notes:</strong> ${escapeHtml(payload.notes || '—')}</p>
      <p><a href="${escapeHtml(googleCalendarUrl)}">Add to Google Calendar</a></p>
    </div>`,
    guestHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#14090e">
      <h2>Your call with Bidyadhar Sahu is confirmed</h2>
      <p>Hi ${escapeHtml(payload.name)},</p>
      <p><strong>Reference:</strong> ${escapeHtml(id)}</p>
      <p><strong>When:</strong> ${escapeHtml(payload.date)} at ${escapeHtml(payload.time)} IST (${payload.durationMinutes} min)</p>
      <p><strong>Join Same Meeting Room:</strong> <a href="${escapeHtml(meetUrl)}">${escapeHtml(meetUrl)}</a></p>
      <p><a href="${escapeHtml(googleCalendarUrl)}">Add to Google Calendar</a></p>
    </div>`,
  });

  return { booking: record, emailSent, emailProvider, status: 201 };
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

  const servicesLabel = brief.services.join(', ') || 'General Inquiry';
  const { emailSent, emailProvider } = await notifyPortfolioOwner({
    subject: `New Project Brief [${id}]: ${brief.name}`,
    replyTo: brief.email,
    plainSummary: [
      `New Project Brief (${id})`,
      `Client: ${brief.name} (${brief.email})`,
      `Phone: ${brief.phone || 'Not provided'}`,
      `Services: ${servicesLabel}`,
      `Timeline: ${brief.timeline}`,
      `Budget: ${brief.budget}`,
      `Details: ${brief.message || 'None provided'}`,
    ].join('\n'),
    html: `<div style="font-family:sans-serif;line-height:1.6;color:#14090e">
      <h2>New Project Brief Received</h2>
      <p><strong>Ref:</strong> ${escapeHtml(id)}</p>
      <p><strong>Client:</strong> ${escapeHtml(brief.name)} (${escapeHtml(brief.email)})</p>
      <p><strong>Phone:</strong> ${escapeHtml(brief.phone || 'Not provided')}</p>
      <p><strong>Services:</strong> ${escapeHtml(servicesLabel)}</p>
      <p><strong>Timeline:</strong> ${escapeHtml(brief.timeline)}</p>
      <p><strong>Budget:</strong> ${escapeHtml(brief.budget)}</p>
      <p><strong>Details:</strong> ${escapeHtml(brief.message || '—')}</p>
    </div>`,
  });

  return { entry, emailSent, emailProvider };
}
