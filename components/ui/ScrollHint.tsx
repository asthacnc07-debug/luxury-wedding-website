"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

/** Gently pulsing "scroll to continue" cue. */
export default function ScrollHint({
  label = "Scroll to continue",
  dark = false,
}: {
  label?: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 1.6 }}
      className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      <span
        className={clsx(
          "font-sans text-[9px] uppercase tracking-luxe",
          dark ? "text-gold-light/80" : "text-gold-deep/80"
        )}
      >
        {label}
      </span>
      <motion.span
        animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className={clsx(
          "block h-7 w-px",
          dark ? "bg-gold-light/70" : "bg-gold/70"
        )}
      />
    </motion.div>
  );
}
