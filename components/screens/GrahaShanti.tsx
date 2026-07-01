"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import { useMounted } from "@/lib/hooks/useMounted";

/**
 * Cinematic 3D scroll reveal for the Graha Shanti card. As the guest scrolls,
 * the card starts small and tilted away, then glides toward the viewer to a
 * centred, face-on rest — with a continuous floating sway, depth shadow, a
 * sweeping sheen, and a parallax contact shadow. Apple-product-reveal feel.
 */
export default function GrahaShanti() {
  const ref = useRef<HTMLElement | null>(null);
  const mounted = useMounted();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // main approach: tilted-back + small + low  ->  centred + face-on + full
  const scale = useTransform(scrollYProgress, [0.1, 0.5, 0.9, 1], [0.66, 1, 1, 0.97]);
  const rotateX = useTransform(scrollYProgress, [0.1, 0.5, 1], [24, 0, -5]);
  const y = useTransform(scrollYProgress, [0.1, 0.5, 1], ["12%", "0%", "-5%"]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.26, 0.92, 1], [0, 1, 1, 0.82]);
  const cardShadow = useTransform(
    scrollYProgress,
    [0.1, 0.5, 1],
    [
      "drop-shadow(0 8px 16px rgba(120,86,44,0.12))",
      "drop-shadow(0 42px 64px rgba(120,86,44,0.40))",
      "drop-shadow(0 30px 48px rgba(120,86,44,0.30))",
    ]
  );

  // parallax contact shadow (stays flatter than the card → depth)
  const groundScale = useTransform(scrollYProgress, [0.1, 0.5, 1], [0.5, 1, 0.95]);
  const groundOpacity = useTransform(scrollYProgress, [0.1, 0.5, 1], [0, 0.35, 0.28]);

  const sparkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: 8 + Math.random() * 84,
        top: 12 + Math.random() * 76,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 4,
        dur: 3 + Math.random() * 3,
      })),
    []
  );

  return (
    <Section id="graha" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-[#f7efdd] via-cream to-[#e6d6bd]" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(255,244,214,0.75), transparent 60%)",
        }}
      />

      {/* ambient gold sparkles to enrich the space */}
      {mounted &&
        sparkles.map((s) => (
        <motion.span
          key={s.id}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-gold-light"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            boxShadow: "0 0 6px rgba(240,220,168,0.9)",
          }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1, 0.6] }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* heading */}
      <div className="pointer-events-none absolute inset-x-0 top-[6.5%] z-20 px-6 text-center">
        <Eyebrow>An Auspicious Beginning</Eyebrow>
      </div>

      {/* blessing line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[6%] z-20 px-6 text-center">
        <p className="font-serif text-base italic text-gold-deep/85">
          We humbly seek your presence &amp; blessings
        </p>
      </div>

      <div
        className="relative z-10 flex h-full w-full items-center justify-center px-6"
        style={{ perspective: 1500 }}
      >
        {/* parallax contact shadow */}
        <motion.div
          aria-hidden
          className="absolute bottom-[13%] h-10 w-[60%] rounded-[50%]"
          style={{
            scale: groundScale,
            opacity: groundOpacity,
            background:
              "radial-gradient(ellipse at center, rgba(80,50,20,0.55), transparent 70%)",
            filter: "blur(16px)",
          }}
        />

        {/* scroll-driven approach */}
        <motion.div
          style={{ scale, rotateX, y, opacity, transformPerspective: 1500 }}
          className="relative [transform-style:preserve-3d]"
        >
          {/* continuous float + gentle dimensional sway */}
          <motion.div
            animate={{ y: [0, -9, 0], rotateY: [-3, 3, -3] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: cardShadow }}
            className="relative aspect-[760/1062] h-[74vh] max-h-[640px]"
          >
            <Image
              src="/images/graha-card-clean.png"
              alt="Graha Shanti Pooja — 18 July, 4 PM, Pihu Baug, Ahmedabad"
              fill
              priority
              sizes="(max-width: 640px) 78vw, 360px"
              className="object-contain"
            />

            {/* sweeping sheen for a curved, premium surface feel */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]">
              <motion.div
                className="absolute inset-y-0 -left-1/2 w-1/2"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.4) 50%, transparent 65%)",
                }}
                animate={{ x: ["-40%", "260%"] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 2.5,
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
