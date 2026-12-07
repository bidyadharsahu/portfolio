import { NextRequest, NextResponse } from 'next/server';
import { buildIcsContent } from '@/lib/meetings-store';

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const id = (sp.get('id') || 'BS-CALL').trim();
  const name = (sp.get('name') || 'Guest').trim();
  const date = (sp.get('date') || '').trim();
  const time = (sp.get('time') || '').trim();
  const durationMinutes = Number(sp.get('duration')) || 30;
  const notes = (sp.get('notes') || '').trim();
  const meetUrl = (sp.get('meet') || '').trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    return NextResponse.json({ error: 'Invalid date or time.' }, { status: 400 });
  }

  const ics = buildIcsContent({
    id,
    name,
    date,
    time,
    durationMinutes,
    notes,
    meetUrl: meetUrl || undefined,
  });

  return new NextResponse(ics, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="bidyadhar-call-${date}.ics"`,
    },
  });
}
