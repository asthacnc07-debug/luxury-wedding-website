"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Lotus from "@/components/ui/Lotus";
import { WEDDING } from "@/lib/constants";

export default function WeddingDate() {
  const ev = WEDDING.events[1];
  return (
    <Section id="date">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-[#e6d6bd]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,244,214,0.6), transparent 62%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center px-8 text-center"
      >
        <Lotus className="mb-4 h-8 w-auto opacity-90" />
        <Eyebrow>You are cordially invited to the</Eyebrow>

        <h2 className="mt-6 font-display text-5xl text-maroon sm:text-6xl">
          Wedding
        </h2>
        <p className="mt-3 font-serif text-xl italic text-gold-deep sm:text-2xl">
          {WEDDING.coupleLine}
        </p>

        <div className="gold-rule my-8 w-48" />

        {/* date block */}
        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="font-display text-3xl text-ink">Sunday</p>
          </div>
          <div className="h-12 w-px bg-gold/40" />
          <div className="text-left">
            <p className="font-display text-3xl text-ink">19 July</p>
            <p className="font-sans text-[11px] uppercase tracking-wide2 text-gold-deep">
              2026
            </p>
          </div>
        </div>

        <p className="mt-6 font-serif text-lg italic text-ink/80">
          {ev.time}
        </p>

        <div className="gold-rule my-8 w-32" />

        <p className="font-sans text-[11px] uppercase tracking-wide2 text-gold-deep">
          Venue
        </p>
        <p className="mt-2 font-display text-2xl text-maroon">
          Nakshatra Party Plot
        </p>
        <p className="mt-1 font-serif text-base italic text-ink/70">
          Harni, Vadodara
        </p>
      </motion.div>
    </Section>
  );
}
