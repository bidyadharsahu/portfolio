import React from 'react';

/**
 * Playmaker-inspired geometric monogram flag emblem (swaps in on scroll)
 */
export function BidyadharMonogram({
  className = 'w-8 h-7',
  dotColor = '#f7b8cc',
}: {
  className?: string;
  dotColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Bidyadhar Sahu mark"
    >
      <path
        d="M3 3H18.5C22.6421 3 26 6.35786 26 10.5C26 12.6952 25.0566 14.6701 23.5515 16.0408C25.6368 17.3282 27 19.6317 27 22.25C27 26.2541 23.7541 29.5 19.75 29.5H3V3Z"
        fill="currentColor"
      />
      <path
        d="M30 4.5C34.4183 4.5 38 8.08172 38 12.5C38 16.9183 34.4183 20.5 30 20.5H28.5V15.5H30C31.6569 15.5 33 14.1569 33 12.5C33 10.8431 31.6569 9.5 30 9.5H28.5V4.5H30Z"
        fill="currentColor"
        opacity="0.78"
      />
      <circle cx="33.5" cy="25.5" r="4" fill={dotColor} />
    </svg>
  );
}

/**
 * Animated AI-Creative kinetic lockup with animated pulse waveform
 */
export function BuilderScript({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#f7b8cc]/35 bg-[#3d0a19]/45 backdrop-blur-md ${className}`}
    >
      <svg
        viewBox="0 0 28 16"
        fill="none"
        className="w-6 h-3.5 text-[#f7b8cc]"
        aria-hidden="true"
      >
        <path
          d="M1 8H5L8 2L12 14L16 4L19.5 11L22 8H27"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <animate
            attributeName="stroke-dasharray"
            values="0,60;60,0"
            dur="2.2s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
      <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#faf7f8]">
        AI-Creative Studio
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#f7b8cc] animate-pulse" />
    </div>
  );
}

/**
 * Playmaker Studio grouped shaft + arrowhead SVG (extends cleanly on button/card hover)
 */
export function PlaymakerArrow({ className = 'w-7 h-3' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 12"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <line
        className="pm-btn-arrow-shaft"
        x1="1"
        y1="6"
        x2="31.5"
        y2="6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M27 1.25L32.5 6L27 10.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Crisp inline vector brand marks for technologies & certification issuers
 */
export function BrandLogo({
  brandKey,
  className = 'w-6 h-6',
}: {
  brandKey: string;
  className?: string;
}) {
  const k = brandKey.toLowerCase();

  switch (k) {
    case 'nextjs':
    case 'next.js':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c1.825 0 3.535-.489 5.008-1.342L9.288 8.397v7.52H7.826V7.5h1.855l8.366 12.01A9.97 9.97 0 0 0 22 12c0-5.523-4.477-10-10-10Zm3.57 11.404-1.46-2.104V7.5h1.46v5.904Z" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6.5 11.2h4.8v1.4H9.6v5.9H8v-5.9H6.5v-1.4Zm6.2 5.4c.5.4 1.2.6 1.9.6.8 0 1.2-.3 1.2-.8 0-.4-.3-.6-1.2-.9l-.7-.2c-1.1-.4-1.7-1-1.7-2 0-1.3 1-2.2 2.6-2.2.8 0 1.6.2 2.1.6l-.6 1.2c-.5-.3-1-.4-1.5-.4-.6 0-1 .3-1 .7s.3.6 1.1.8l.7.2c1.2.4 1.9 1 1.9 2.1 0 1.4-1.1 2.3-2.9 2.3-1 0-1.9-.3-2.5-.8l.6-1.2Z" />
        </svg>
      );

    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M7.2 13.8c-1.7 0-2.6-.9-2.6-2.1 0-1.4 1.1-2.3 3-2.3.7 0 1.3.1 1.8.3v-.5c0-.9-.6-1.4-1.6-1.4-.7 0-1.4.2-2 .5l-.5-1.1c.8-.4 1.7-.7 2.8-.7 1.8 0 2.9.9 2.9 2.6v4.6H9.6l-.2-.9c-.6.6-1.3 1-2.2 1Zm.5-1.2c.6 0 1.2-.3 1.7-.9v-1c-.4-.1-.9-.2-1.4-.2-1 0-1.6.4-1.6 1.1 0 .6.5 1 1.3 1ZM13.5 13.7 11.8 6.8h1.6l1 4.8 1.2-4.8h1.5l1.2 4.8 1-4.8h1.6l-1.7 6.9h-1.6l-1.2-4.7-1.2 4.7h-1.7Z" />
          <path d="M3.4 17.5c4.6 3.1 11.9 3.3 16.9.2l-.7-1.1c-4.5 2.6-11.1 2.4-15.4-.3l-.8 1.2Zm16.6-1.4 1.4.3-.3 1.5-1.1-1.8Z" />
        </svg>
      );

    case 'azure':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M10.2 3.5 4.2 17.4h4.7l2.9-7.2 3.7 7.2H20L13.1 3.5h-2.9Zm-1.1 14.9 3.8-3.4-2.1-4.2-4.8 7.6h3.1Z" />
        </svg>
      );

    case 'oracle':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className={className}>
          <rect x="2.5" y="7" width="19" height="10" rx="5" />
        </svg>
      );

    case 'google':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M21.4 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.3c-.2 1.2-.9 2.2-1.9 2.9v2.4h3.1c1.8-1.7 2.9-4.1 2.9-7.1Z" />
          <path d="M12 21.8c2.6 0 4.9-.9 6.5-2.4l-3.1-2.4c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3.2v2.5c1.6 3.2 5 5.5 8.8 5.5Z" opacity="0.85" />
          <path d="M6.4 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.7H3.2A9.8 9.8 0 0 0 2.2 12c0 1.6.4 3.1 1 4.3l3.2-2.5Z" opacity="0.7" />
          <path d="M12 6c1.4 0 2.7.5 3.7 1.4l2.8-2.8C16.9 3.1 14.6 2.2 12 2.2c-3.8 0-7.2 2.2-8.8 5.5l3.2 2.5C7.2 7.8 9.4 6 12 6Z" opacity="0.9" />
        </svg>
      );

    case 'solidity':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M15.8 2 11.9 9H4.1L8 2h7.8ZM8 15l3.9-6H4.1L8 15Z" opacity="0.75" />
          <path d="M12.1 15H19.9L16 22H8.2l3.9-7ZM16 9l-3.9 6h7.8L16 9Z" />
        </svg>
      );

    case 'chainlink':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" className={className}>
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" />
        </svg>
      );

    case 'threejs':
    case 'three.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className}>
          <polygon points="4,4 20,8 8,20" />
          <polygon points="12,6 14,14 6,12" />
        </svg>
      );

    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M13.7 21.4c-.6.8-1.9.4-1.9-.6V13.6h8c1.1 0 1.7 1.3 1 2.2l-7.1 5.6Z" />
          <path d="M10.3 2.6c.6-.8 1.9-.4 1.9.6v7.2H4.2c-1.1 0-1.7-1.3-1-2.2l7.1-5.6Z" opacity="0.72" />
        </svg>
      );

    case 'nodejs':
    case 'node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className={className}>
          <polygon points="12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2" />
          <path d="M9.5 14.5v-5l5 5v-5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M11.9 2.5C8.5 2.5 8.8 4 8.8 4v2.3h3.2v.8H7.4S4.5 6.8 4.5 10.7c0 3.9 2.5 3.8 2.5 3.8h1.5v-2.1s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.2V4.7s.3-2.2-5.5-2.2Zm-1.5 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" />
          <path d="M12.1 21.5c3.4 0 3.1-1.5 3.1-1.5v-2.3H12v-.8h4.6s2.9.3 2.9-3.6c0-3.9-2.5-3.8-2.5-3.8h-1.5v2.1s.1 2.5-2.4 2.5H8.9s-2.3 0-2.3 2.2v3.1s-.3 2.1 5.5 2.1Zm1.5-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" opacity="0.72" />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M6.5 9h2.2v2.2H6.5V9Zm2.7 0h2.2v2.2H9.2V9Zm2.7 0h2.2v2.2h-2.2V9Zm-2.7-2.6h2.2v2.2H9.2V6.4Zm2.7 0h2.2v2.2h-2.2V6.4Zm2.7 2.6h2.2v2.2h-2.2V9ZM21 11.4c-.6-.4-1.7-.5-2.4-.3-.2-.8-.7-1.6-1.5-2.1l-.3-.2-.2.3c-.4.6-.5 1.5-.3 2.2-.3.2-.8.4-1.4.4H3.2c-.3 1.8.2 4 1.6 5.5 1.3 1.4 3.3 2.1 5.7 2.1 5.1 0 8.9-2.4 10.6-6.9.7 0 2.1 0 2.8-1.4l.1-.2-.2-.2Z" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3.5" />
          <path d="M5 6.5v10c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-10" />
          <path d="M5 11.5c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12.2 2.2s4.8 4.4 4.8 9.9c0 4.3-2.9 7.3-4.3 8.4l-.5.4v1.8h-.7v-1.8l-.5-.4c-1.4-1.1-4.3-4.1-4.3-8.4 0-5.5 4.8-9.9 4.8-9.9h.7Zm-.3 4.1v12.8c.9-.9 3-3.4 3-7.1 0-3-1.8-5.1-3-5.7Z" />
        </svg>
      );

    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M14.3 2.5 4.8 12l2.9 2.9 12.4-12.4h-5.8Zm0 9.1-4.8 4.8 4.8 5.1h5.8l-5.1-5.1 5.1-4.8h-5.8Z" />
        </svg>
      );

    case 'tailwind':
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6Zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12Z" />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M5.6 18.2 7.5 4.3c.1-.7 1-.9 1.4-.3l2.6 4.9-5.9 9.3Zm12.8.2-2.2-13c-.1-.6-.9-.8-1.3-.3L5.6 18.4l6 3.4c.4.2.9.2 1.3 0l5.5-3.4ZM12.3 10l-1.9-3.6-4 10.6 5.9-7Z" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <polygon points="12,3.5 22,20.5 2,20.5" />
        </svg>
      );

    case 'isc2':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M12 2.5 4.5 5.8v5.7c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V5.8L12 2.5Z" />
          <path d="M9.2 12.2 11.2 14.2 15.2 10.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.86 8.37 6.84 9.73.5.09.68-.22.68-.49v-1.72c-2.78.62-3.37-1.38-3.37-1.38-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M6.5 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM4.8 10h3.4v10H4.8V10Zm5.4 0h3.2v1.4h.1c.5-.9 1.6-1.7 3.3-1.7 3.5 0 4.2 2.3 4.2 5.4V20h-3.4v-4.4c0-1.1 0-2.4-1.5-2.4s-1.7 1.2-1.7 2.3V20h-3.4V10Z" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 12h6M12 9v6" strokeLinecap="round" />
        </svg>
      );
  }
}
