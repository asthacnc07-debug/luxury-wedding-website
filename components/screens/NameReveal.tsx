"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 94;
const frameSrc = (i: number) =>
  `/scroll-seq/frame-${String(i).padStart(3, "0")}.webp?v=3`;

/**
 * Scroll-scrubbed velvet scroll. A tall section pins a full-screen stage; the
 * 94-frame sequence (closed → open) is preloaded and drawn on a canvas, with
 * the frame index driven by scroll progress — forward as you scroll down,
 * backward as you scroll up, perfectly in sync. Transparent frames over cream.
 */
export default function NameReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const draw = (idx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = imagesRef.current[idx];
    if (!ctx || !img || !img.complete || !img.naturalWidth) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    // object-contain, centered
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let dw: number;
    let dh: number;
    if (ir > cr) {
      dw = cw;
      dh = cw / ir;
    } else {
      dh = ch;
      dw = ch * ir;
    }
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  };

  // preload every frame
  useEffect(() => {
    let loaded = 0;
    const arr: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      const done = () => {
        loaded += 1;
        if (i === 0) draw(0);
        if (loaded === FRAME_COUNT) {
          setReady(true);
          draw(frameRef.current);
        }
      };
      img.onload = done;
      img.onerror = done;
      arr.push(img);
    }
    imagesRef.current = arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // scroll progress -> frame index (hold open near the very end)
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const t = Math.min(1, p / 0.92);
    const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(t * (FRAME_COUNT - 1))));
    if (idx !== frameRef.current) {
      frameRef.current = idx;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => draw(idx));
    }
  });

  // redraw on resize
  useEffect(() => {
    const onResize = () => draw(frameRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={sectionRef}
      id="name"
      data-screen="name"
      className="relative h-[175svh] bg-[#ead9bd]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        {/* cream ground */}
        <div className="absolute inset-0 bg-gradient-to-b from-ivory via-cream to-[#ead9bd]" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(255,244,214,0.55), transparent 64%)",
          }}
        />

        {/* the scroll, drawn frame-by-frame */}
        <canvas
          ref={canvasRef}
          className="relative z-[10] h-[90svh] w-full max-w-[460px]"
        />
      </div>
    </section>
  );
}
