"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Peacock from "@/components/ui/Peacock";
import { WEDDING } from "@/lib/constants";

export default function VenueMap() {
  return (
    <Section id="map">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-[#ead9bd]" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-6 flex w-full max-w-sm flex-col items-center text-center"
      >
        <Eyebrow>Where to Celebrate</Eyebrow>

        <div className="mt-6 w-full space-y-5">
          {WEDDING.venues.map((v) => {
            const query = encodeURIComponent(`${v.name}, ${v.address}`);
            const d = 0.012;
            const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${
              v.lng - d
            },${v.lat - d},${v.lng + d},${v.lat + d}&layer=mapnik&marker=${v.lat},${v.lng}`;
            const directions = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
            return (
              <div key={v.name} className="glass-card rounded-2xl p-4 text-left">
                <p className="font-sans text-[9px] uppercase tracking-luxe text-gold-deep">
                  {v.title}
                </p>
                <p className="mt-1 font-display text-xl text-maroon">{v.name}</p>
                <p className="font-serif text-sm italic text-ink/70">
                  {v.address}
                </p>

                {/* real interactive map */}
                <div className="mt-3 overflow-hidden rounded-xl border border-gold/40 shadow-inner">
                  <iframe
                    title={`Map of ${v.name}`}
                    src={embed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-36 w-full"
                    style={{ border: 0, filter: "sepia(0.12) saturate(1.05)" }}
                  />
                </div>

                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center rounded-full border border-gold/60 px-5 py-2 font-sans text-[10px] uppercase tracking-wide2 text-gold-deep transition-colors hover:bg-gold/15"
                >
                  Get Directions ↗
                </a>
              </div>
            );
          })}
        </div>
      </motion.div>

      <Peacock className="absolute bottom-3 right-4 h-24 w-auto opacity-90 sm:h-36" />
    </Section>
  );
}
