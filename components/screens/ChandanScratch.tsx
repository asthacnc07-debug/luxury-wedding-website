"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Section from "@/components/ui/Section";
import FlowerFrames from "@/components/ui/FlowerFrames";
import Eyebrow from "@/components/ui/Eyebrow";
import Lotus from "@/components/ui/Lotus";
import ScrollHint from "@/components/ui/ScrollHint";
import { WEDDING } from "@/lib/constants";
import { useCountdown } from "@/lib/hooks/useCountdown";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

const REVEAL_THRESHOLD = 0.3;

function CountdownCard({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");
  return (
    <div className="glass-card flex aspect-square flex-col items-center justify-center rounded-2xl">
      <div className="relative h-[1em] overflow-hidden font-display text-4xl leading-none text-maroon sm:text-5xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="block tabular-nums"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1.5 font-sans text-[8px] uppercase tracking-luxe text-gold-deep">
        {label}
      </span>
    </div>
  );
}

export default function ChandanScratch() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const drawing = useRef(false);
  const lastCheck = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const reduced = usePrefersReducedMotion();
  const t = useCountdown(WEDDING.date);

  // 3s after the date is revealed, transition this same slide to the countdown.
  useEffect(() => {
    if (!revealed) return;
    const id = window.setTimeout(() => setShowCountdown(true), 1000);
    return () => clearTimeout(id);
  }, [revealed]);

  const paintChandan = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width: w, height: h } = canvas;
    ctx.globalCompositeOperation = "source-over";

    ctx.fillStyle = "#cdab6f";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 26; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = w * (0.12 + Math.random() * 0.3);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      const light = Math.random() > 0.5;
      grad.addColorStop(0, light ? "rgba(222,198,150,0.5)" : "rgba(168,128,72,0.4)");
      grad.addColorStop(1, "rgba(205,171,111,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 22; i++) {
      const y = Math.random() * h;
      ctx.beginPath();
      ctx.moveTo(-10, y);
      ctx.bezierCurveTo(w * 0.3, y + (Math.random() - 0.5) * 40, w * 0.7, y + (Math.random() - 0.5) * 40, w + 10, y + (Math.random() - 0.5) * 30);
      ctx.strokeStyle = Math.random() > 0.5
        ? `rgba(232,212,170,${0.05 + Math.random() * 0.08})`
        : `rgba(150,112,60,${0.05 + Math.random() * 0.08})`;
      ctx.lineWidth = 4 + Math.random() * 14;
      ctx.stroke();
    }

    for (let i = 0; i < (w * h) / 110; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const dark = Math.random() > 0.5;
      ctx.fillStyle = dark
        ? `rgba(120,84,44,${0.04 + Math.random() * 0.1})`
        : `rgba(240,222,184,${0.05 + Math.random() * 0.1})`;
      ctx.fillRect(x, y, Math.random() * 1.6 + 0.4, Math.random() * 1.6 + 0.4);
    }

    const vg = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.7);
    vg.addColorStop(0, "rgba(150,112,60,0)");
    vg.addColorStop(1, "rgba(120,86,44,0.4)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(86,56,26,0.55)";
    ctx.font = `500 ${Math.max(12, w * 0.066)}px Marcellus, Georgia, serif`;
    ctx.fillText("Scratch the chandan", w / 2, h / 2 - w * 0.03);
    ctx.font = `400 ${Math.max(11, w * 0.05)}px Marcellus, Georgia, serif`;
    ctx.fillText("to reveal", w / 2, h / 2 + w * 0.06);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const setup = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      paintChandan(canvas);
    };
    setup();
    const ro = new ResizeObserver(() => {
      if (!revealed) setup();
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [paintChandan, revealed]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / rect.width;
    const x = (clientX - rect.left) * dpr;
    const y = (clientY - rect.top) * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26 * dpr, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const now = performance.now();
    if (now - lastCheck.current < 250) return;
    lastCheck.current = now;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const step = 16;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        total++;
        if (data[(y * canvas.width + x) * 4 + 3] === 0) clear++;
      }
    }
    if (clear / total > REVEAL_THRESHOLD) setRevealed(true);
  }, []);

  const onDown = (e: React.PointerEvent) => {
    if (revealed) return;
    drawing.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drawing.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
    checkProgress();
  };
  const onUp = () => {
    drawing.current = false;
    checkProgress();
  };

  return (
    <Section id="chandan" ref={sectionRef}>
      <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-[#ead9bd]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(255,244,214,0.5), transparent 60%)",
        }}
      />

      {/* scroll-controlled floral transition: cover → spread → border frame */}
      <FlowerFrames targetRef={sectionRef} />

      <div className="relative z-10 w-full max-w-sm px-6 text-center">
        <AnimatePresence mode="wait">
          {!showCountdown ? (
            <motion.div
              key="scratch"
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9 }}
            >
              <Eyebrow>A Sacred Promise</Eyebrow>

              <div
                ref={wrapRef}
                className="relative mx-auto mt-6 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-[18px] border border-gold/50 shadow-[0_16px_44px_rgba(120,86,44,0.32)] sm:max-w-[250px]"
              >
                {/* reveal underneath — richer parchment for strong contrast */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#f3e6c8] to-[#e7d3a8]">
                  <span className="font-sans text-[10px] uppercase tracking-luxe text-gold-deep">
                    {WEDDING.coupleLine}
                  </span>
                  <h2 className="mt-4 font-display text-5xl leading-none text-maroon sm:text-6xl">
                    Save
                    <br />
                    the Date
                  </h2>
                  <div className="gold-rule my-5 w-28" />
                  <p className="font-serif text-2xl font-medium italic text-maroon-soft">
                    {WEDDING.dateLabel}
                  </p>
                </div>

                <AnimatePresence>
                  {!revealed && (
                    <motion.canvas
                      ref={canvasRef}
                      onPointerDown={onDown}
                      onPointerMove={onMove}
                      onPointerUp={onUp}
                      onPointerLeave={onUp}
                      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 h-full w-full cursor-grab touch-none active:cursor-grabbing"
                      style={{ touchAction: "none" }}
                    />
                  )}
                </AnimatePresence>
              </div>

              <p className="mt-6 h-5 font-serif text-sm italic text-gold-deep/80">
                {revealed ? "The countdown begins…" : ""}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Lotus className="mx-auto mb-3 h-7 w-auto opacity-90" />
              <Eyebrow>Counting every moment</Eyebrow>
              <h2 className="mt-4 font-display text-3xl text-maroon sm:text-4xl">
                Until We Wed
              </h2>
              <p className="mt-2 font-serif text-base italic text-gold-deep">
                {WEDDING.dateLabel}
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <CountdownCard value={t.days} label="Days" />
                <CountdownCard value={t.hours} label="Hours" />
                <CountdownCard value={t.minutes} label="Minutes" />
                <CountdownCard value={t.seconds} label="Seconds" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!reduced && (
        <ScrollHint label={showCountdown ? "Scroll to continue" : "Scratch above"} />
      )}
    </Section>
  );
}
