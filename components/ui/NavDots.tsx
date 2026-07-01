"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCREENS } from "@/lib/constants";

/** Slim vertical progress dots; appears after the door is unlocked. */
export default function NavDots({ visible }: { visible: boolean }) {
  const [active, setActive] = useState<string>(SCREENS[0]);

  useEffect(() => {
    if (!visible) return;
    const sections = SCREENS.map((s) =>
      document.querySelector(`[data-screen="${s}"]`)
    ).filter(Boolean) as Element[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = (e.target as HTMLElement).dataset.screen;
            if (id) setActive(id);
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [visible]);

  const go = (id: string) => {
    const el = document.querySelector(`[data-screen="${id}"]`);
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: Element) => void } }
    ).__lenis;
    if (el && lenis) lenis.scrollTo(el);
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="fixed right-3 top-1/2 z-[75] hidden -translate-y-1/2 flex-col items-center gap-2.5 sm:flex"
          aria-label="Section navigation"
        >
          {SCREENS.map((s) => (
            <button
              key={s}
              onClick={() => go(s)}
              aria-label={`Go to ${s} section`}
              className="group relative flex h-3 w-3 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  active === s
                    ? "h-3 w-3 bg-gold shadow-gold"
                    : "h-1.5 w-1.5 bg-gold/40 group-hover:bg-gold/70"
                }`}
              />
            </button>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
