'use client';

import { useEffect, useState } from 'react';

// Active from Dec 27, 2026 00:00 IST until Jan 15, 2027 00:00 IST (disappears automatically on Jan 15, 2027)
export const FESTIVAL_START_MS = new Date('2026-12-27T00:00:00+05:30').getTime();
export const NEW_YEAR_2027_MS = new Date('2027-01-01T00:00:00+05:30').getTime();
export const FESTIVAL_END_MS = new Date('2027-01-15T00:00:00+05:30').getTime();

export interface CountdownParts {
  d: string;
  h: string;
  m: string;
  sec: string;
}

export function formatCountdown(diffMs: number): CountdownParts {
  const s = Math.max(0, Math.floor(diffMs / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return {
    d: String(d).padStart(2, '0'),
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
    sec: String(sec).padStart(2, '0'),
  };
}

export function triggerFirecrackers(salvos = 5) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('bs:firecrackers', { detail: { salvos } }));
}

export function useNewYearFestival() {
  const [active, setActive] = useState(false);
  const [isNewYear, setIsNewYear] = useState(false);
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    formatCountdown(NEW_YEAR_2027_MS - Date.now())
  );

  useEffect(() => {
    const sync = () => {
      const now = Date.now();
      const force = new URLSearchParams(window.location.search).get('newyear') === '1';
      const inWindow = force || (now >= FESTIVAL_START_MS && now < FESTIVAL_END_MS);
      setActive(inWindow);
      setIsNewYear(now >= NEW_YEAR_2027_MS);
      if (now < NEW_YEAR_2027_MS) {
        setCountdown(formatCountdown(NEW_YEAR_2027_MS - now));
      }
    };

    sync();
    const id = setInterval(sync, 1000);
    return () => clearInterval(id);
  }, []);

  return { active, isNewYear, countdown };
}
