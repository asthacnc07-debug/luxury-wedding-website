"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

/** Small spaced uppercase label with flanking hairlines — the luxury "kicker". */
export default function Eyebrow({
  children,
  className,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        "flex items-center justify-center gap-3 sm:gap-4",
        className
      )}
    >
      <span
        className={clsx(
          "h-px w-8 sm:w-12",
          dark ? "bg-gold-light/60" : "bg-gold/60"
        )}
      />
      <span
        className={clsx(
          "font-sans text-[10px] sm:text-xs uppercase tracking-luxe",
          dark ? "text-gold-light/90" : "text-gold-deep/90"
        )}
      >
        {children}
      </span>
      <span
        className={clsx(
          "h-px w-8 sm:w-12",
          dark ? "bg-gold-light/60" : "bg-gold/60"
        )}
      />
    </motion.div>
  );
}
