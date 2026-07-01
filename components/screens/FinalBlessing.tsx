"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Peacock from "@/components/ui/Peacock";
import { WEDDING } from "@/lib/constants";

export default function FinalBlessing() {
  return (
    <Section id="blessing">
      {/* rich maroon ground */}
      <div className="absolute inset-0 bg-[#3E0E12]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 18%, rgba(120,30,36,0.95), transparent 55%), radial-gradient(circle at 50% 100%, rgba(201,162,75,0.2), transparent 60%)",
        }}
      />
      {/* candle glow at base */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(255,170,70,0.35), transparent 70%)",
        }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <Peacock className="absolute bottom-4 left-3 h-36 w-auto opacity-80 sm:h-52" />
      <Peacock className="absolute bottom-4 right-3 h-36 w-auto -scale-x-100 opacity-80 sm:h-52" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-md px-9 text-center"
      >
        <div className="text-gold-foil text-gold-foil-shimmer mx-auto font-display text-5xl">
          ॐ
        </div>
        <p className="mt-3 font-serif text-sm italic tracking-wide2 text-gold-light/80">
          Shubh Vivah
        </p>

        <div className="gold-rule mx-auto my-7 w-44" />

        <p className="font-serif text-base leading-relaxed text-ivory/90 sm:text-lg">
          {WEDDING.blessing}
        </p>

        <div className="gold-rule mx-auto my-8 w-32" />

        <p className="font-sans text-[10px] uppercase tracking-luxe text-gold-light/70">
          With warm regards
        </p>
        <p className="text-gold-foil text-gold-foil-shimmer mt-3 font-display text-3xl sm:text-4xl">
          {WEDDING.host}
        </p>
        <p className="mt-6 font-serif text-sm italic text-gold-light/80">
          {WEDDING.hashtag}
        </p>
      </motion.div>
    </Section>
  );
}
