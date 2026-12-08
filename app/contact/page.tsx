'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, Check, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { PROFILE } from '@/lib/portfolio-data';
import { dispatchEmailFallbackIfNeeded } from '@/lib/notify-client';
import { BrandLogo } from '../components/TechLogos';

const SERVICES = [
  { label: 'Full-Stack Web App', key: 'nextjs' },
  { label: 'Cloud / AWS Setup', key: 'aws' },
  { label: 'Blockchain / Smart Contracts', key: 'solidity' },
  { label: 'WebAR / 3D Showcase', key: 'threejs' },
  { label: 'Mobile App (Flutter / Android)', key: 'flutter' },
  { label: 'AI / Automation Pipeline', key: 'python' },
];

const TIMELINES = [
  '1–2 Weeks (Fast Sprint)',
  '3–6 Weeks (MVP Launch)',
  '2–3 Months (Full Platform)',
  'Flexible / Need Estimate',
];

const BUDGETS = [
  '₹15,000 – ₹40,000 ($200–$500)',
  '₹40,000 – ₹1,00,000 ($500–$1.2k)',
  '₹1,00,000+ ($1.2k+)',
  'Discuss on Strategy Call',
];

export default function ContactBriefPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [services, setServices] = useState<string[]>(['Full-Stack Web App']);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleService = (s: string) => {
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error('Please enter your name and email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          services,
          timeline,
          budget,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not send brief.');
        setSubmitting(false);
        return;
      }
      const briefId = data.brief?.id || 'SENT';
      await dispatchEmailFallbackIfNeeded(
        data.emailSent,
        `New Project Brief [${briefId}]: ${name.trim()}`,
        {
          Reference: briefId,
          Name: name.trim(),
          Email: email.trim(),
          Phone: phone.trim() || 'Not provided',
          Services: services.join(', ') || 'General Inquiry',
          Timeline: timeline,
          Budget: budget,
          Message: message.trim() || 'None provided',
        }
      );

      setSubmittedRef(briefId);
      toast.success('Project brief received!');
    } catch {
      toast.error('Network error submitting brief.');
    } finally {
      setSubmitting(false);
    }
  };

  const progressPercent = (step / totalSteps) * 100;

  return (
    <div className="pt-32 pb-24 relative z-10">
      <div className="pm-container space-y-20">
        {/* Playmaker /contact hero + 3-column metadata */}
        <section className="space-y-12 border-b border-[var(--pm-border)] pb-14">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f7b8cc]">Contact</p>
            <h1 className="text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.98]">
              Let&apos;s make something happen.
            </h1>
            <p className="text-base sm:text-xl text-[var(--pm-muted)] max-w-2xl">
              Have a product to launch, a cloud stack to fix, or an idea to prototype? Complete the
              5-step brief below or book a live slot directly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2 text-sm">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--pm-muted)] mb-1.5">
                Base
              </p>
              <p className="font-medium">{PROFILE.location}</p>
              <p className="text-[var(--pm-muted)]">Remote Worldwide</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--pm-muted)] mb-1.5">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium hover:text-[#f7b8cc] transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--pm-muted)] mb-1.5">
                Phone
              </p>
              <a
                href={PROFILE.phoneHref}
                className="font-medium hover:text-[#f7b8cc] transition-colors"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Webcros-inspired 5-Step Project Brief Wizard */}
        <section className="max-w-3xl space-y-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#f7b8cc]">
              0{step} / 0{totalSteps}
            </span>
            <div className="flex-1 h-[2px] bg-[var(--pm-border)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#f7b8cc] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--pm-muted)] hover:text-[#f7b8cc] transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" /> Skip to Live Call
            </Link>
          </div>

          {submittedRef ? (
            <div className="rounded-3xl border border-[#f7b8cc]/35 bg-gradient-to-br from-[#3d0a19] via-[#17111a] to-[#0b0a0d] p-8 sm:p-12 text-[#faf7f8] space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f7b8cc] text-[#14090e] font-mono text-xs font-bold">
                <Check className="w-4 h-4" /> BRIEF RECEIVED • {submittedRef}
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight">
                Thanks, {name}. Your brief is in.
              </h2>
              <p className="text-[#cbc4c9] max-w-xl">
                I usually reply within 24 hours. Want to lock a live walkthrough right now?
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-white transition-colors"
                >
                  <Calendar className="w-4 h-4" /> Pick a Meeting Slot
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setStep(1);
                    setMessage('');
                  }}
                  className="px-5 py-3.5 rounded-full border border-white/25 text-sm font-medium hover:border-[#f7b8cc] transition-colors"
                >
                  Send Another Brief
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[var(--pm-border)] bg-[var(--pm-surface)] p-7 sm:p-10 space-y-8"
            >
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs text-[#f7b8cc] mb-2 inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> STEP 01
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      What are we building together?
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {SERVICES.map((item) => {
                      const active = services.includes(item.label);
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => toggleService(item.label)}
                          className={`flex items-center gap-3 rounded-2xl p-4 border text-left transition-all ${
                            active
                              ? 'bg-[#6b122b] border-[#f7b8cc] text-[#faf7f8]'
                              : 'border-[var(--pm-border)] bg-white/[0.02] hover:border-[#f7b8cc]/45'
                          }`}
                        >
                          <BrandLogo
                            brandKey={item.key}
                            className={`w-5 h-5 shrink-0 ${active ? 'text-[#f7b8cc]' : 'text-[var(--pm-muted)]'}`}
                          />
                          <span className="text-sm font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs text-[#f7b8cc] mb-2">STEP 02</p>
                    <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      Target shipping timeline?
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {TIMELINES.map((item) => {
                      const active = timeline === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTimeline(item)}
                          className={`rounded-2xl p-4 border text-left text-sm font-medium transition-all ${
                            active
                              ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e] font-semibold'
                              : 'border-[var(--pm-border)] bg-white/[0.02] hover:border-[#f7b8cc]/45'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs text-[#f7b8cc] mb-2">STEP 03</p>
                    <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      Expected project budget?
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {BUDGETS.map((item) => {
                      const active = budget === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setBudget(item)}
                          className={`rounded-2xl p-4 border text-left text-sm font-medium transition-all ${
                            active
                              ? 'bg-[#f7b8cc] border-[#f7b8cc] text-[#14090e] font-semibold'
                              : 'border-[var(--pm-border)] bg-white/[0.02] hover:border-[#f7b8cc]/45'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs text-[#f7b8cc] mb-2">STEP 04</p>
                    <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      Tell me about the scope.
                    </h2>
                  </div>

                  <div>
                    <div className="flex justify-end">
                      <label htmlFor="brief-msg" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                        Project Brief / Links
                      </label>
                    </div>
                    <textarea
                      id="brief-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Core features, reference links, or goals you want to hit..."
                      className="wc-input resize-none"
                    />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs text-[#f7b8cc] mb-2">STEP 05</p>
                    <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                      Where should I send the plan?
                    </h2>
                  </div>

                  <div>
                    <div className="flex justify-end">
                      <label htmlFor="brief-name" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                        Name *
                      </label>
                    </div>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Johnson"
                      className="wc-input"
                    />
                  </div>

                  <div>
                    <div className="flex justify-end">
                      <label htmlFor="brief-email" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                        Email Address *
                      </label>
                    </div>
                    <input
                      id="brief-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@email.com"
                      className="wc-input"
                    />
                  </div>

                  <div>
                    <div className="flex justify-end">
                      <label htmlFor="brief-phone" className="font-mono text-[10px] uppercase tracking-widest text-[var(--pm-muted)]">
                        Phone (Optional)
                      </label>
                    </div>
                    <input
                      id="brief-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="wc-input"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[var(--pm-border)]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pm-muted)] hover:text-[var(--pm-text)] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <span className="font-mono text-[11px] text-[var(--pm-muted)]">
                    Takes under 60 seconds
                  </span>
                )}

                {step < totalSteps ? (
                  <button
                    key="continue-btn"
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] transition-colors"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    key="submit-btn"
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#f7b8cc] text-[#14090e] text-sm font-semibold hover:bg-[#faf7f8] disabled:opacity-50 transition-colors"
                  >
                    {submitting ? 'Sending Brief...' : 'Submit Brief'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
