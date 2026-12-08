import { NextRequest, NextResponse } from 'next/server';
import {
  buildIcsContent,
  createMeetingBooking,
  getSlotsForDate,
} from '@/lib/meetings-store';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get('date');
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json(
      { error: 'Please pass a valid date query parameter (YYYY-MM-DD).' },
      { status: 400 }
    );
  }

  const slots = await getSlotsForDate(date);
  return NextResponse.json({ date, slots });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const date = String(body.date || '').trim();
    const time = String(body.time || '').trim();
    const meetingType = (['discovery', 'architecture', 'kickoff'].includes(body.meetingType)
      ? body.meetingType
      : 'discovery') as 'discovery' | 'architecture' | 'kickoff';
    const durationMinutes = Number(body.durationMinutes) || 30;
    const timezone = String(body.timezone || 'Asia/Kolkata');
    const phone = body.phone ? String(body.phone).trim() : undefined;
    const company = body.company ? String(body.company).trim() : undefined;
    const notes = String(body.notes || '').trim();
    const projectFocus = Array.isArray(body.projectFocus)
      ? body.projectFocus.map((x: unknown) => String(x))
      : [];

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Please select a valid date.' }, { status: 400 });
    }
    if (!/^\d{2}:\d{2}$/.test(time)) {
      return NextResponse.json({ error: 'Please select a valid time slot.' }, { status: 400 });
    }

    const fwdHost = request.headers.get('x-forwarded-host') || request.headers.get('host');
    const fwdProto = request.headers.get('x-forwarded-proto') || 'https';
    const origin = fwdHost
      ? `${fwdHost.includes('localhost') || fwdHost.startsWith('127.') ? 'http' : fwdProto}://${fwdHost}`
      : request.nextUrl.origin;

    const result = await createMeetingBooking(
      {
        name,
        email,
        phone,
        company,
        meetingType,
        durationMinutes,
        date,
        time,
        timezone,
        projectFocus,
        notes,
      },
      origin
    );

    if (result.error || !result.booking) {
      return NextResponse.json(
        { error: result.error || 'Could not confirm slot.' },
        { status: result.status }
      );
    }

    const icsContent = buildIcsContent(result.booking);
    return NextResponse.json(
      {
        booking: result.booking,
        icsContent,
        googleCalendarUrl: result.booking.googleCalendarUrl,
        emailSent: result.emailSent ?? false,
        emailProvider: result.emailProvider ?? null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid booking request payload.' }, { status: 400 });
  }
}
