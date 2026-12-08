import { NextRequest, NextResponse } from 'next/server';
import { saveProjectBrief } from '@/lib/meetings-store';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = body.phone ? String(body.phone).trim() : undefined;
    const services = Array.isArray(body.services)
      ? body.services.map((s: unknown) => String(s))
      : [];
    const timeline = String(body.timeline || 'Flexible').trim();
    const budget = String(body.budget || 'Discuss on call').trim();
    const message = String(body.message || '').trim();

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const saved = await saveProjectBrief({
      name,
      email,
      phone,
      services,
      timeline,
      budget,
      message,
    });

    return NextResponse.json(
      {
        brief: saved.entry,
        emailSent: saved.emailSent,
        emailProvider: saved.emailProvider,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Could not submit project brief.' }, { status: 400 });
  }
}
