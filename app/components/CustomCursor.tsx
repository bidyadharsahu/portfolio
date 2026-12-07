'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Playmaker Studio precision + crosshair & 17px difference ring cursor.
 * Expands over interactive controls and turns into a solid Light Pink label pill on cards.
 */
export default function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'default' | 'link' | 'view'>('default');
  const [labelText, setLabelText] = useState('View');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches;
    if (!fine) return;

    setEnabled(true);
    const root = document.documentElement;
    let x = -100;
    let y = -100;
    let raf = 0;

    const paint = () => {
      raf = 0;
      if (curRef.current) {
        curRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
      if (!root.classList.contains('pm-cur-ready')) {
        paint();
        root.classList.add('pm-cur-ready');
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.tagName === 'IFRAME') {
        root.classList.remove('pm-cur-ready');
        setState('default');
        return;
      }

      const labelHost = target.closest('[data-cursor-label]') as HTMLElement | null;
      if (labelHost) {
        setLabelText(labelHost.dataset.cursorLabel || 'View');
        setState('view');
      } else if (target.closest('a, button, [role="button"], input, textarea, select, label')) {
        setState('link');
      } else {
        setState('default');
      }
    };

    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        root.classList.remove('pm-cur-ready');
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('pm-cur-ready');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={curRef}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[1000] pointer-events-none hidden lg:block will-change-transform"
      style={{
        mixBlendMode: state === 'view' ? 'normal' : 'difference',
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      {/* Center Playmaker + crosshair */}
      <div
        className={`absolute left-0 top-0 w-[9px] h-[9px] -ml-[4.5px] -mt-[4.5px] transition-opacity duration-200 ${
          state === 'default' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'linear-gradient(#fff,#fff) center/1.5px 9px no-repeat, linear-gradient(#fff,#fff) center/9px 1.5px no-repeat',
        }}
      />

      {/* Outer ring -> solid Light Pink view pill */}
      <div
        className="w-[17px] h-[17px] -ml-[8.5px] -mt-[8.5px] rounded-full border-[1.5px] transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          borderColor: state === 'view' ? '#f7b8cc' : '#ffffff',
          backgroundColor: state === 'view' ? '#f7b8cc' : 'transparent',
          transform:
            state === 'view'
              ? 'scale(5.2)'
              : state === 'link'
              ? 'scale(1.65)'
              : 'scale(1)',
        }}
      />

      {/* Label text centered inside expanded pink circle */}
      <span
        className={`absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] font-medium tracking-wide text-[#14090e] whitespace-nowrap transition-opacity duration-200 ${
          state === 'view' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {labelText}
      </span>
    </div>
  );
}
