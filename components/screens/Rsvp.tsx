"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Peacock from "@/components/ui/Peacock";
import { WEDDING } from "@/lib/constants";

export default function Rsvp() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const status =
      attending === "yes"
        ? `will joyfully attend with ${guests || "—"} guest(s)`
        : "regretfully cannot make it";
    const msg = encodeURIComponent(
      `RSVP for ${WEDDING.coupleLine}'s wedding:\nName: ${name || "—"}\n${
        name ? "We " : ""
      }${status}. 🌸`
    );
    const phone = WEDDING.rsvp[0].phone.replace(/[^\d]/g, "");
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  };

  const inputCls =
    "w-full rounded-md border border-gold/40 bg-ivory/70 px-4 py-2.5 font-serif text-base text-ink placeholder-ink/40 outline-none transition-colors focus:border-gold";

  return (
    <Section id="rsvp">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-[#ead9bd]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(255,244,214,0.6), transparent 60%)",
        }}
      />

      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-7 w-full max-w-sm text-center"
      >
        <Eyebrow>Kindly RSVP</Eyebrow>
        <p className="mt-3 font-serif text-sm italic text-gold-deep">
          By {WEDDING.rsvpBy}
        </p>

        <div className="mt-7 space-y-3.5 text-left">
          <input
            className={inputCls}
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className={inputCls}
            type="number"
            min={1}
            placeholder="Number of guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />

          <p className="pt-2 font-sans text-[11px] uppercase tracking-wide2 text-gold-deep">
            Will you be attending?
          </p>
          <div className="flex flex-col gap-2.5 pl-1">
            {[
              { v: "yes", label: "Yes, I'll be there" },
              { v: "no", label: "Regretfully, can't make it" },
            ].map((o) => (
              <button
                key={o.v}
                type="button"
                onClick={() => setAttending(o.v as "yes" | "no")}
                className="flex items-center gap-3 text-left"
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                    attending === o.v
                      ? "border-gold-deep"
                      : "border-gold/50"
                  }`}
                >
                  {attending === o.v && (
                    <span className="h-2 w-2 rounded-full bg-gold-deep" />
                  )}
                </span>
                <span className="font-serif text-base text-ink">{o.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="relative mt-8 inline-flex items-center justify-center overflow-hidden rounded-full px-9 py-3 font-sans text-[11px] uppercase tracking-wide2 text-maroon"
        >
          <span className="absolute inset-0 bg-gold-sheen bg-[length:200%_auto] animate-shimmer" />
          <span className="relative">Submit RSVP</span>
        </motion.button>
      </motion.form>

      <Peacock className="absolute bottom-3 left-4 h-28 w-auto opacity-95 sm:h-40" />
    </Section>
  );
}
