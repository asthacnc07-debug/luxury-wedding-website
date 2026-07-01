"use client";

import { forwardRef, ReactNode } from "react";
import clsx from "clsx";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Optional dark veil for legibility over bright imagery */
  veil?: boolean;
};

/**
 * Full-bleed cinematic section. Sections fill the viewport edge-to-edge and
 * stack directly against one another (no gaps), so the scenes stay connected.
 * The single global gold frame sits over the outer edge.
 */
const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { id, children, className, veil = false },
  ref
) {
  return (
    <section
      ref={ref}
      id={id}
      data-screen={id}
      className={clsx(
        "relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-warm-black",
        className
      )}
    >
      {veil && (
        <div className="pointer-events-none absolute inset-0 z-[1] bg-veil" />
      )}
      {children}
    </section>
  );
});

export default Section;
