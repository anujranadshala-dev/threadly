import React from 'react';

/**
 * Threadly's mark: a "T" whose stem curls away like a loose thread. Kept in sync with public/favicon.svg.
 */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <rect width="32" height="32" rx="8" fill="#0f766e" />
    <path d="M9 10.5h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path
      d="M16 10.5v8.5c0 3.2 2.1 5 5 5h1.5"
      stroke="#fff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

/** Mark plus "Threadly" wordmark. The wordmark hides below `sm`, so callers add an sr-only label for phones. */
export const Logo: React.FC<{ tagline?: boolean }> = ({ tagline = true }) => (
  <span className="flex items-center gap-2.5">
    <LogoMark className="w-10 h-10 shrink-0 transition-transform group-hover:scale-105" />
    <span className="hidden sm:block">
      <span className="block text-2xl font-bold tracking-tight leading-none text-[#1c1917] font-editorial">
        Threadly
      </span>
      {tagline && (
        <span className="block mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#0f766e]">
          Style, thoughtfully picked
        </span>
      )}
    </span>
  </span>
);
