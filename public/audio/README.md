# Ambient music

**Currently playing:** `ambient.m4a` — a flute instrumental of *Inkem Inkem
Inkem Kaavaale* (Geetha Govindam, "Flute Siva" cover), extracted from the
user's video file. It fades in the moment the guest taps the gold key.

To swap it, drop a new file here and update the `src` in
`components/providers/AudioProvider.tsx` (currently `/audio/ambient.m4a`).
`.m4a`, `.mp3`, and `.ogg` all work in modern browsers.

The site works perfectly without it — the music toggle simply stays silent if
the file is missing.

## Where to find royalty-free royal Indian instrumentals
- **Pixabay Music** — https://pixabay.com/music/search/indian%20instrumental/ (free, no attribution)
- **YouTube Audio Library** — search "sitar", "Indian wedding", "raga"
- **Uppbeat / Artlist / Epidemic Sound** — premium, licensed

## Recommended vibe
Soft sitar + flute + tanpura drone, slow tempo, ~70–80 BPM, looping cleanly.
Keep it under ~3 MB (mono, 128 kbps is plenty for ambient) for fast loading.

## Tip
Trim it to loop seamlessly (the player loops automatically). Tools: Audacity
(free) → "Repeat" + crossfade the ends.
