"use client";

/** Small ornamental gold lotus / motif used to enrich the coded screens. */
export default function Lotus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 46" className={className} fill="none" aria-hidden>
      <g fill="url(#lotusG)">
        <path d="M40 44 C40 24 40 14 40 4 C44 14 44 32 40 44 Z" />
        <path d="M40 44 C40 26 30 18 18 16 C23 30 30 40 40 44 Z" />
        <path d="M40 44 C40 26 50 18 62 16 C57 30 50 40 40 44 Z" />
        <path d="M40 44 C38 30 26 24 12 26 C20 38 30 43 40 44 Z" opacity="0.7" />
        <path d="M40 44 C42 30 54 24 68 26 C60 38 50 43 40 44 Z" opacity="0.7" />
      </g>
      {/* small flanking dots */}
      <circle cx="6" cy="30" r="1.6" fill="url(#lotusG)" />
      <circle cx="74" cy="30" r="1.6" fill="url(#lotusG)" />
      <defs>
        <linearGradient id="lotusG" x1="0" y1="0" x2="0" y2="46">
          <stop stopColor="#F0DCA8" />
          <stop offset="1" stopColor="#A47E2B" />
        </linearGradient>
      </defs>
    </svg>
  );
}
