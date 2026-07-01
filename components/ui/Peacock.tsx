"use client";

/** Reusable ornamental peacock (SVG). Used to anchor the coded screens. */
export default function Peacock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 170" className={className} fill="none" aria-hidden>
      <g fill="none" strokeWidth="2" strokeLinecap="round" stroke="url(#pkTeal)">
        <path d="M60 96 C30 110 18 138 24 168" />
        <path d="M60 96 C42 116 36 144 40 170" />
        <path d="M60 96 C60 120 60 146 60 170" />
        <path d="M60 96 C78 116 84 144 80 170" />
        <path d="M60 96 C90 110 102 138 96 168" />
      </g>
      <g>
        {[
          [24, 168],
          [40, 170],
          [60, 170],
          [80, 170],
          [96, 168],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="6" fill="url(#pkBlue)" />
            <circle cx={cx} cy={cy} r="2.6" fill="url(#pkGold)" />
          </g>
        ))}
      </g>
      <path
        d="M60 96 C52 96 47 86 49 70 C51 52 56 36 64 26 C60 40 58 58 60 74 C61 86 64 92 60 96 Z"
        fill="url(#pkBody)"
      />
      <circle cx="66" cy="22" r="7" fill="url(#pkBlue)" />
      <path
        d="M70 17 L78 9 M73 20 L82 16 M68 14 L70 5"
        stroke="url(#pkTeal)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="69" cy="21" r="1.6" fill="#1A130D" />
      <path d="M72 23 l8 2 -8 2 z" fill="url(#pkGold)" />
      <defs>
        <linearGradient id="pkTeal" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#1E7E74" />
          <stop offset="1" stopColor="#0E5249" />
        </linearGradient>
        <linearGradient id="pkBlue" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#2E6FA8" />
          <stop offset="1" stopColor="#173E63" />
        </linearGradient>
        <linearGradient id="pkBody" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#247C76" />
          <stop offset="1" stopColor="#123E63" />
        </linearGradient>
        <linearGradient id="pkGold" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F0DCA8" />
          <stop offset="1" stopColor="#C9A24B" />
        </linearGradient>
      </defs>
    </svg>
  );
}
