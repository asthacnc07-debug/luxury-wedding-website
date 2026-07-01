"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import clsx from "clsx";

/**
 * Slow cinematic Ken-Burns background image with a built-in warm grade.
 * Used as the base layer for the photographic screens.
 */
export default function KenBurns({
  src,
  alt,
  priority = false,
  className,
  from = 1.08,
  to = 1.18,
  duration = 16,
  origin = "center",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  from?: number;
  to?: number;
  duration?: number;
  origin?: string;
}) {
  return (
    <div className={clsx("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: origin }}
        initial={{ scale: from }}
        animate={{ scale: to }}
        transition={{
          duration,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
