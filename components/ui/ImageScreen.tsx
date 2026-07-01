"use client";

import { ReactNode } from "react";
import Section from "@/components/ui/Section";
import KenBurns from "@/components/ui/KenBurns";
import ScrollHint from "@/components/ui/ScrollHint";

/**
 * A screen whose visual IS the designed artwork (text already baked into the
 * image). We just present it full-bleed with a slow cinematic Ken-Burns drift
 * and atmosphere — no duplicate typography overlaid.
 */
export default function ImageScreen({
  id,
  src,
  alt,
  priority = false,
  from = 1.06,
  to = 1.16,
  duration = 20,
  origin = "center",
  hint,
  hintLabel,
  children,
}: {
  id: string;
  src: string;
  alt: string;
  priority?: boolean;
  from?: number;
  to?: number;
  duration?: number;
  origin?: string;
  hint?: boolean;
  hintLabel?: string;
  children?: ReactNode;
}) {
  return (
    <Section id={id}>
      <KenBurns
        src={src}
        alt={alt}
        priority={priority}
        from={from}
        to={to}
        duration={duration}
        origin={origin}
      />
      {children}
      {hint && <ScrollHint dark label={hintLabel ?? "Scroll to continue"} />}
    </Section>
  );
}
