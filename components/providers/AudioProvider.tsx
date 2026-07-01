"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type AudioState = {
  /** true once the user has unlocked the door and audio has been allowed */
  started: boolean;
  playing: boolean;
  start: () => void;
  toggle: () => void;
};

const AudioCtx = createContext<AudioState | null>(null);

const TARGET_VOLUME = 0.55;
const FADE_MS = 2600;

export function AudioProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Create the audio element once.
  useEffect(() => {
    const el = new Audio("/audio/ambient.m4a");
    el.loop = true;
    el.volume = 0;
    el.preload = "auto";
    ref.current = el;
    return () => {
      el.pause();
      ref.current = null;
    };
  }, []);

  const fadeTo = useCallback((target: number, done?: () => void) => {
    const el = ref.current;
    if (!el) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const from = el.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / FADE_MS);
      el.volume = from + (target - from) * p;
      if (p < 1) {
        fadeRef.current = requestAnimationFrame(step);
      } else {
        done?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  // Called on first user interaction (door unlock). Browsers require a
  // user gesture before audio can play — this is invoked from a tap handler.
  const start = useCallback(() => {
    const el = ref.current;
    if (!el || started) return;
    el.volume = 0;
    el.play()
      .then(() => {
        setStarted(true);
        setPlaying(true);
        fadeTo(TARGET_VOLUME);
      })
      .catch(() => {
        // Autoplay blocked or file missing — mark started so the toggle shows.
        setStarted(true);
        setPlaying(false);
      });
  }, [started, fadeTo]);

  const toggle = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (playing) {
      fadeTo(0, () => el.pause());
      setPlaying(false);
    } else {
      el.play()
        .then(() => {
          setPlaying(true);
          fadeTo(TARGET_VOLUME);
        })
        .catch(() => setPlaying(false));
    }
  }, [playing, fadeTo]);

  // Pause when tab is hidden, resume when visible (only if it was playing).
  useEffect(() => {
    const onVis = () => {
      const el = ref.current;
      if (!el) return;
      if (document.hidden) {
        el.pause();
      } else if (playing) {
        el.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [playing]);

  return (
    <AudioCtx.Provider value={{ started, playing, start, toggle }}>
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio(): AudioState {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
