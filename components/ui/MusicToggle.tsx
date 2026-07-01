"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useAudio } from "@/components/providers/AudioProvider";

/** Floating glass music control — appears only after the door is unlocked. */
export default function MusicToggle() {
  const { started, playing, toggle } = useAudio();

  return (
    <AnimatePresence>
      {started && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onClick={toggle}
          aria-label={playing ? "Mute music" : "Play music"}
          className="glass-card fixed right-4 top-4 z-[80] flex h-11 w-11 items-center justify-center rounded-full text-gold-deep shadow-glass sm:right-6 sm:top-6"
        >
          <span className="flex items-end gap-[2px]" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[2.5px] rounded-full bg-gold-deep"
                animate={
                  playing
                    ? { height: [5, 15, 7, 17, 6] }
                    : { height: 4 }
                }
                transition={
                  playing
                    ? {
                        duration: 1.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.15,
                      }
                    : { duration: 0.3 }
                }
                style={{ height: 6 }}
              />
            ))}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
