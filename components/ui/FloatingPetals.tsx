"use client";

import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

type Petal = {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  rotate: number;
  hue: string;
  opacity: number;
};

const PETAL_COLORS = [
  "#E7C6BE", // blush
  "#F0DCA8", // gold light
  "#EFE4D2", // cream
  "#E8D2A6", // champagne
  "#D9A7A0", // rose
];

/**
 * Ambient rose / mogra petals drifting down across the whole viewport.
 * Pure CSS keyframes (GPU transforms) → cheap on mobile.
 * Density auto-scales down on small screens.
 */
export default function FloatingPetals({ count = 16 }: { count?: number }) {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const petals = useMemo<Petal[]>(() => {
    const n =
      typeof window !== "undefined" && window.innerWidth < 640
        ? Math.round(count * 0.6)
        : count;
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 10 + Math.random() * 16,
      delay: Math.random() * 14,
      duration: 14 + Math.random() * 14,
      drift: (Math.random() - 0.5) * 160,
      rotate: Math.random() * 360,
      hue: PETAL_COLORS[i % PETAL_COLORS.length],
      opacity: 0.45 + Math.random() * 0.45,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, mounted]);

  if (!mounted || reduced) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.72,
              background: p.hue,
              opacity: p.opacity,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              ["--drift" as string]: `${p.drift}px`,
              ["--rot" as string]: `${p.rotate}deg`,
            } as React.CSSProperties
          }
        />
      ))}

      <style jsx>{`
        .petal {
          position: absolute;
          top: -6%;
          border-radius: 60% 60% 60% 60% / 80% 80% 40% 40%;
          filter: drop-shadow(0 4px 6px rgba(140, 90, 60, 0.18));
          animation-name: fall;
          animation-timing-function: ease-in;
          animation-iteration-count: infinite;
          transform: rotate(var(--rot));
          will-change: transform, opacity;
        }
        @keyframes fall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(var(--rot)) scale(0.9);
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          88% {
            opacity: 1;
          }
          100% {
            transform: translate3d(var(--drift), 112vh, 0)
              rotate(calc(var(--rot) + 320deg)) scale(1.05);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
