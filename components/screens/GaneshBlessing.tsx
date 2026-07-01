"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { WEDDING } from "@/lib/constants";

export default function GaneshBlessing() {
  return (
    <Section id="ganesh">
      {/* fullscreen Ganesh ji video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/ganesh-idol.png"
      >
        <source src="/video/ganesh.mp4" type="video/mp4" />
      </video>

      {/* soft cinematic vignette + warm grade */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-warm-black/30 via-transparent to-warm-black/55" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(circle, rgba(255,246,214,0.5) 0%, transparent 62%)",
        }}
        animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* mantra */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6 }}
        className="text-gold-foil text-gold-foil-shimmer absolute top-[7%] z-[3] w-full px-6 text-center font-display text-2xl sm:text-3xl"
      >
        {WEDDING.ganeshBlessing}
      </motion.p>
    </Section>
  );
}
