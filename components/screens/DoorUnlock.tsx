"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";
import { useMounted } from "@/lib/hooks/useMounted";
import { useAudio } from "@/components/providers/AudioProvider";

type Phase = "idle" | "unlocking" | "opening" | "done";

const KEY_X = "50%";
const KEY_Y = "52%";

export default function DoorUnlock({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const mounted = useMounted();
  const { start } = useAudio();

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const angle = (i / 40) * Math.PI * 2;
        const dist = 70 + Math.random() * 200;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 40,
          size: 3 + Math.random() * 6,
          delay: Math.random() * 0.3,
        };
      }),
    []
  );

  // falling petals baked into the artwork are static — add live ones
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        delay: Math.random() * 8,
        duration: 9 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 120,
        hue: ["#E7C6BE", "#D9A7A0", "#C98E86"][i % 3],
      })),
    []
  );

  const handleUnlock = useCallback(() => {
    if (phase !== "idle") return;
    start();
    setPhase("unlocking");
    window.setTimeout(() => setPhase("opening"), 1000);
    window.setTimeout(() => {
      setPhase("done");
      const lenis = (window as unknown as { __lenis?: { start: () => void } })
        .__lenis;
      lenis?.start();
      document.body.classList.remove("is-locked");
      onComplete();
    }, 3200);
  }, [phase, start, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-warm-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <button
            onClick={handleUnlock}
            aria-label="Tap to unlock the invitation"
            className="absolute inset-0 z-30 h-full w-full cursor-pointer outline-none"
          />

          {/* push-in camera */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.02 }}
            animate={
              phase === "opening"
                ? { scale: 1.5 }
                : phase === "unlocking"
                ? { scale: 1.08 }
                : { scale: 1.02 }
            }
            transition={{
              duration: phase === "opening" ? 2.1 : 1,
              ease: [0.6, 0, 0.2, 1],
            }}
          >
            {/* key-less door */}
            <Image
              src="/images/door-bg.jpg"
              alt="Ornate royal palace door — tap to unlock"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            <motion.div
              className="absolute inset-0 bg-warm-black"
              initial={{ opacity: 0.16 }}
              animate={{ opacity: phase === "idle" ? 0.16 : 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
          </motion.div>

          {/* pulsing glow behind the key */}
          {phase === "idle" && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: KEY_X,
                top: KEY_Y,
                width: "46vmin",
                height: "46vmin",
                background:
                  "radial-gradient(circle, rgba(255,224,150,0.38) 0%, rgba(201,162,75,0.1) 45%, transparent 70%)",
              }}
              animate={{ scale: [1, 1.14, 1], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* floating, glowing key */}
          {phase !== "opening" && (
            <div className="pointer-events-none absolute left-1/2 top-[51%] z-[25] -translate-x-1/2 -translate-y-1/2">
              <motion.img
                src="/images/key-gold.png"
                alt=""
                className="h-[36vh] w-auto sm:h-[40vh]"
                style={{
                  filter:
                    "drop-shadow(0 0 16px rgba(255,228,150,0.85)) drop-shadow(0 0 42px rgba(232,210,166,0.55))",
                }}
                animate={
                  phase === "idle"
                    ? { y: [-9, 9, -9] }
                    : { opacity: 0, scale: 1.25 }
                }
                transition={
                  phase === "idle"
                    ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.6, ease: "easeOut" }
                }
              />
            </div>
          )}

          {/* live falling petals (client-only → no hydration mismatch) */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {mounted &&
              petals.map((p) => (
              <motion.span
                key={p.id}
                className="absolute top-[-8%] rounded-[60%_60%_60%_60%/80%_80%_40%_40%]"
                style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.72, background: p.hue }}
                animate={{ y: ["0vh", "118vh"], x: [0, p.drift], rotate: [0, 320], opacity: [0, 1, 1, 0] }}
                transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeIn" }}
              />
            ))}
          </div>

          {/* key dissolving into gold particles */}
          {phase !== "idle" && (
            <div className="pointer-events-none absolute z-20" style={{ left: KEY_X, top: KEY_Y }}>
              {particles.map((p) => (
                <motion.span
                  key={p.id}
                  className="absolute rounded-full bg-gold-light"
                  style={{ width: p.size, height: p.size, boxShadow: "0 0 8px rgba(255,236,180,0.9)" }}
                  initial={{ x: 0, y: 0, opacity: 0 }}
                  animate={{ x: p.x, y: p.y, opacity: [0, 1, 0], scale: [1, 0.3] }}
                  transition={{ duration: 1.7, delay: p.delay, ease: "easeOut" }}
                />
              ))}
            </div>
          )}

          {/* doors parting light */}
          <motion.div
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 -translate-x-1/2"
            initial={{ width: 0, opacity: 0 }}
            animate={phase === "opening" ? { width: "150%", opacity: 1 } : { width: 0, opacity: 0 }}
            transition={{ duration: 2, ease: [0.6, 0, 0.2, 1] }}
            style={{
              background:
                "radial-gradient(ellipse at center, #fff8e6 0%, rgba(255,240,200,0.9) 30%, rgba(232,210,166,0.4) 60%, transparent 80%)",
              filter: "blur(8px)",
            }}
          />

          {/* final warm bloom */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-40 bg-[#fff8e6]"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "opening" ? [0, 0, 0.9] : 0 }}
            transition={{ duration: 2.4, ease: "easeIn", times: [0, 0.5, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
