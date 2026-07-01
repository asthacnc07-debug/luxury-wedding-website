# Karan weds Maitri — Luxury Cinematic Wedding Invitation

An ultra-premium, mobile-first, cinematic Indian wedding invitation experience.
Built as a fullscreen vertical story: tap the gold key to unlock the palace
door, then scroll through 13 cinematic scenes with floating petals, gold dust,
ornate filigree corners, and ambient royal music.

Built with **Next.js 14 · React 18 · Tailwind CSS · Framer Motion · GSAP · Lenis**.

---

## Run locally

Requires **Node 18.17+**.

```bash
cd luxury-wedding-website
npm install
npm run dev
```

Open **http://localhost:3000** — best viewed on a phone (or use your browser's
device toolbar / responsive mode).

### Production build
```bash
npm run build
npm start
```

---

## The 13 screens

| # | Screen | Highlight |
|---|--------|-----------|
| 1 | Door Unlock | Tap the floating gold key → it dissolves into particles, music fades in, doors flood with divine light |
| 2 | Ganesh Blessing | Sacred temple scene, god-rays, glowing aura |
| 3 | Name Reveal | Names form letter-by-letter out of gold dust |
| 4 | Chandan Scratch | Finger-scratch the sandalwood to reveal "Save the Date" |
| 5 | Countdown | Live glass + gold countdown with flip-ticking digits |
| 6 | Graha Shanti | Pooja scene with drifting sacred smoke |
| 7 | Join Hands | Tap → the two hands glide together, gold bloom + petal burst |
| 8 | Couple Photo | Cinematic Ken-Burns reveal with light leaks |
| 9 | Wedding Date | Grand glassmorphism invitation card |
| 10 | Phere | Sacred fire glow, flickering warmth |
| 11 | RSVP | Ornate card, luxury buttons, tap-to-call contacts |
| 12 | Venue Map | Gold map pins + "Get Directions" |
| 13 | Final Blessing | Deep maroon, peacock motifs, the full invitation message |

---

## Folder structure

```
luxury-wedding-website/
├── app/
│   ├── layout.tsx          # fonts, metadata, <html> shell
│   ├── page.tsx            # providers → Experience
│   └── globals.css         # design tokens, glass/gold utilities
├── components/
│   ├── Experience.tsx      # orchestrates gate + all 13 screens + atmosphere
│   ├── providers/
│   │   ├── SmoothScroll.tsx   # Lenis + GSAP ScrollTrigger
│   │   └── AudioProvider.tsx  # ambient music w/ gesture-gated autoplay + fade
│   ├── screens/            # one file per screen (1–13)
│   └── ui/                 # FloatingPetals, GoldDust, OrnateCorners,
│                           # GoldKey, KenBurns, Section, Eyebrow,
│                           # ScrollHint, MusicToggle, NavDots
├── lib/
│   ├── constants.ts        # ⭐ ALL wedding content lives here — edit this
│   └── hooks/              # useCountdown, usePrefersReducedMotion
└── public/
    ├── images/             # your wedding photos
    ├── decor/              # floral reference art
    └── audio/              # drop ambient.mp3 here (see audio/README.md)
```

---

## Editing your content

Everything — names, date, venues, RSVP numbers, the blessing text — lives in
**`lib/constants.ts`**. Change it there and the whole site updates.

To swap a photo, replace the file in `public/images/` (keep the same name) or
update the `src` in the matching `components/screens/*` file.

---

## Animation architecture

- **Lenis** drives buttery smooth scroll; it's wired into **GSAP ScrollTrigger**
  so any scroll-driven sequence stays in sync. Scroll starts **locked** and is
  released the instant the door is unlocked.
- **Framer Motion** handles component-level motion: `whileInView` reveals,
  letter staggers, the countdown flip, interactive bursts. All easing uses the
  luxe curve `cubic-bezier(0.22, 1, 0.36, 1)` for slow, organic motion.
- **Atmosphere** is global and lives above the content: `GoldDust` (one canvas),
  `FloatingPetals` (CSS keyframes), `OrnateCorners` (SVG).
- **`prefers-reduced-motion`** is respected everywhere — heavy effects disable.

---

## Music integration

1. Put a looping royal instrumental at `public/audio/ambient.mp3`
   (see `public/audio/README.md` for free sources & tips).
2. It auto-starts — faded in — on the **tap-to-unlock** gesture (required by
   browser autoplay policies; that's why audio is gated behind the door).
3. A floating glass music toggle (top-right) lets guests mute/unmute; it also
   auto-pauses when the tab is hidden.

---

## Performance optimization

- **Next/Image** with AVIF/WebP, `fill` + `sizes="100vw"`, `priority` only on
  the first two above-the-fold images.
- **Petals scale down ~40%** on small screens; **gold dust** is a single
  DPR-capped canvas (max 2×) rather than DOM nodes.
- All motion uses **GPU-friendly transforms/opacity** (`will-change` on petals).
- Heavy atmosphere mounts **only after** the door unlocks.
- **Optimize the source images** before shipping — they're currently 1–3 MB.
  Run e.g. `npx @squoosh/cli --webp auto public/images/*` or use
  [squoosh.app](https://squoosh.app) to get each under ~300 KB.
- Deploy on **Vercel** for automatic image optimization + edge CDN.

---

## Best practices baked in for cinematic web

- **Slow, eased, organic** motion — nothing linear or robotic.
- **One gesture, one payoff** — each interaction (key, scratch, hands) has a
  clear, emotional reward.
- **Depth via layering** — vignettes, light leaks, glows, glass blur.
- **Restraint** — generous negative space, refined type hierarchy
  (Cormorant Garamond + Marcellus + Jost), a single gold accent system.
- **Mobile-first** — full `100svh` sections, touch-tuned scratch & tap, no
  hover-dependent interactions.
- **Graceful degradation** — works without music, without JS-heavy effects, and
  for reduced-motion users.

---

🤖 Scaffolded with Claude Code.
```
