"use client";

import { RefObject, useEffect, useRef } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FLOWER_COUNT = 46;
const flowerSrc = (i: number) =>
  `/flowers-seq/frame-${String(i).padStart(3, "0")}.webp`;

/**
 * Scroll-controlled floral transition. Plays the transparent flower frames
 * (fully covering → spreading outward → elegant border frame) scrubbed by the
 * host section's scroll progress. Canvas rendering + rAF for smoothness; the
 * whole arrangement stays connected (we just step through the source frames).
 */
export default function FlowerFrames({
  targetRef,
}: {
  targetRef: RefObject<HTMLElement>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "center center"],
  });
  // cover (0) while entering → border frame (last) by the time it's centred
  const frameIdx = useTransform(scrollYProgress, [0.12, 0.66], [0, FLOWER_COUNT - 1]);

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
    // object-cover
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let dw: number;
    let dh: number;
    if (ir > cr) {
      dh = ch;
      dw = ch * ir;
    } else {
      dw = cw;
      dh = cw / ir;
    }
    // anchor to the BOTTOM so the lower floral swag sits on the screen edge
    // (no empty gap below the flowers before the next section)
    ctx.drawImage(img, (cw - dw) / 2, ch - dh, dw, dh);
  };

  // preload all frames
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    let firstDrawn = false;
    for (let i = 0; i < FLOWER_COUNT; i++) {
      const img = new Image();
      img.src = flowerSrc(i);
      img.onload = () => {
        if (!firstDrawn && i === 0) {
          firstDrawn = true;
          draw(frameRef.current);
        }
      };
      imgs[i] = img;
    }
    imagesRef.current = imgs;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(frameIdx, "change", (v) => {
    const idx = Math.min(FLOWER_COUNT - 1, Math.max(0, Math.round(v)));
    if (idx === frameRef.current) return;
    frameRef.current = idx;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => draw(idx));
  });

  useEffect(() => {
    const onResize = () => draw(frameRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[20] h-full w-full"
    />
  );
}
