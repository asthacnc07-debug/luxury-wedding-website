"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useMemo, useRef, useState } from "react";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

/**
 * The bride's and groom's hands fill the screen edge-to-edge (arms anchored to
 * the screen corners). As the guest scrolls, they glide together until the
 * fingertips meet the palm in the centre — gold bloom + petal burst — and the
 * arms stay at the edges throughout.
 */
export default function JoinHands() {
  const ref = useRef<HTMLElement | null>(null);
  const [joined, setJoined] = useState(false);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  // converge to centre; arms remain at the edges (only a small inward glide)
  const brideX = useTransform(scrollYProgress, [0.12, 0.9], ["-9%", "2.5%"]);
  const groomX = useTransform(scrollYProgress, [0.12, 0.9], ["9%", "-2.5%"]);
  const glow = useTransform(scrollYProgress, [0.78, 0.98], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.9 && !joined) setJoined(true);
  });

  const burst = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const d = 40 + Math.random() * 130;
        return {
          id: i,
          x: Math.cos(a) * d,
          y: Math.sin(a) * d,
          s: 6 + Math.random() * 11,
          delay: Math.random() * 0.2,
          color: i % 2 ? "#E7C6BE" : "#F0DCA8",
        };
      }),
    []
  );

  return (
    <Section id="hands" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-[#efe2cf] via-[#ead9c2] to-[#e3cdb2]" />

      {/* bride hand — arm anchored to the left edge */}
      <motion.div className="absolute inset-0 z-[2]" style={{ x: brideX }}>
        <Image
          src="/images/bride-hand.png"
          alt="Bride's mehndi hand reaching"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* groom hand — arm anchored to the right edge */}
      <motion.div className="absolute inset-0 z-[2]" style={{ x: groomX }}>
        <Image
          src="/images/groom-hand.png"
          alt="Groom's hand reaching"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* gold bloom at the meeting point */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[3] -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: glow }}
      >
        <motion.div
          className="h-36 w-36 rounded-full sm:h-48 sm:w-48"
          style={{
            background:
              "radial-gradient(circle, rgba(255,244,214,0.85) 0%, rgba(201,162,75,0.3) 42%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* petal burst */}
      {joined && !reduced && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[3]">
          {burst.map((p) => (
            <motion.span
              key={p.id}
              className="absolute"
              style={{
                width: p.s,
                height: p.s * 0.7,
                background: p.color,
                borderRadius: "60% 60% 60% 60% / 80% 80% 40% 40%",
              }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
              animate={{
                x: p.x,
                y: p.y,
                opacity: [0, 1, 0],
                scale: [0.5, 1.1, 0.6],
                rotate: Math.random() * 360,
              }}
              transition={{ duration: 2, delay: p.delay, ease: "easeOut" }}
            />
          ))}
        </div>
      )}

      {/* text — kept clear of the hands, top & bottom */}
      <div className="pointer-events-none absolute inset-x-0 top-[9%] z-[10] flex flex-col items-center px-6 text-center">
        <Eyebrow>Two Souls, One Journey</Eyebrow>
        <div className="mt-4 h-14">
          <AnimatePresence>
            {joined && (
              <motion.p
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.4 }}
                className="font-serif text-xl italic leading-snug text-maroon sm:text-2xl"
              >
                &ldquo;In your hand, I found forever.&rdquo;
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[10%] z-[10] flex justify-center">
        <AnimatePresence mode="wait">
          {!joined && (
            <motion.p
              key="prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="font-sans text-[11px] uppercase tracking-luxe text-gold-deep"
            >
              Scroll to bring them together
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
