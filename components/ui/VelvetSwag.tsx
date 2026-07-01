"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Draped velvet swag (valance), shown UNCROPPED at full width — the ends run
 * off both sides and the drape dips in the middle. Placed (by its parent) so it
 * sits across the seam between two scenes, hiding the join. Gently waves.
 */
export default function VelvetSwag() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none w-full"
      style={{ transformOrigin: "center center" }}
      animate={{ y: [0, 5, 0], skewX: [-0.3, 0.3, -0.3], scaleX: [1, 1.012, 1] }}
      transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
    >
      <Image
        src="/images/velvet-swag.png"
        alt=""
        width={1080}
        height={1920}
        priority
        className="h-auto w-full drop-shadow-[0_24px_38px_rgba(40,8,12,0.45)]"
      />
    </motion.div>
  );
}
