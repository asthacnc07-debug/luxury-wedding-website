"use client";

import { motion } from "framer-motion";

/**
 * Global luxury frame on every screen: a softly glowing gold border (matching
 * the door artwork) with ornate filigree corners. Sits at the same inset as
 * the Section stage so the dark margin shows a thin framed edge.
 */

function FiligreeCorner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 150" className={className} fill="none" aria-hidden>
      <g stroke="url(#ofGold)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M14 14 H66" />
        <path d="M14 14 V66" />
        <path d="M20 20 C20 46 38 62 66 62" opacity="0.7" />
        <path d="M20 20 C46 20 62 38 62 66" opacity="0.7" />
        <path d="M14 84 C14 52 38 34 78 36 C56 40 44 56 46 78 C48 96 62 106 82 104" />
        <path d="M28 28 C54 24 84 36 94 68" opacity="0.5" />
        <path
          d="M78 36 c12 -7 26 -5 36 3 c-12 -1 -24 1 -36 -3 Z"
          fill="url(#ofGold)"
          stroke="none"
          opacity="0.9"
        />
        <path
          d="M46 78 c-7 12 -5 26 3 36 c-1 -12 1 -24 -3 -36 Z"
          fill="url(#ofGold)"
          stroke="none"
          opacity="0.9"
        />
        <circle cx="14" cy="14" r="3.6" fill="url(#ofGold)" stroke="none" />
        <circle cx="82" cy="104" r="2.4" fill="url(#ofGold)" stroke="none" />
        <circle cx="104" cy="82" r="2.4" fill="url(#ofGold)" stroke="none" />
      </g>
      <defs>
        <linearGradient id="ofGold" x1="0" y1="0" x2="150" y2="150">
          <stop stopColor="#9A7426" />
          <stop offset="0.5" stopColor="#F2E0B0" />
          <stop offset="1" stopColor="#C9A24B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function OrnateFrame() {
  const corner =
    "w-[54px] h-[54px] sm:w-[92px] sm:h-[92px] md:w-[120px] md:h-[120px]";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      {/* glowing gold border */}
      <motion.div
        className="absolute inset-[6px] rounded-[12px] border border-gold/70 sm:inset-[9px]"
        animate={{
          boxShadow: [
            "0 0 14px rgba(201,162,75,0.25), inset 0 0 18px rgba(201,162,75,0.12)",
            "0 0 30px rgba(232,210,166,0.5), inset 0 0 30px rgba(201,162,75,0.22)",
            "0 0 14px rgba(201,162,75,0.25), inset 0 0 18px rgba(201,162,75,0.12)",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* fine inner hairline */}
      <div className="absolute inset-[10px] rounded-[9px] border border-gold/25 sm:inset-[14px]" />

      {/* filigree corners pinned to the frame */}
      <div className="absolute inset-[6px] sm:inset-[9px]">
        <FiligreeCorner className={`absolute left-0 top-0 ${corner}`} />
        <FiligreeCorner
          className={`absolute right-0 top-0 -scale-x-100 ${corner}`}
        />
        <FiligreeCorner
          className={`absolute left-0 bottom-0 -scale-y-100 ${corner}`}
        />
        <FiligreeCorner
          className={`absolute right-0 bottom-0 -scale-x-100 -scale-y-100 ${corner}`}
        />
      </div>
    </div>
  );
}
