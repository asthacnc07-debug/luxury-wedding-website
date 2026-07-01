import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury royal Indian wedding palette
        ivory: "#F7F1E6",
        cream: "#EFE4D2",
        champagne: "#E8D2A6",
        gold: "#C9A24B",
        "gold-deep": "#A47E2B",
        "gold-light": "#F0DCA8",
        blush: "#E7C6BE",
        "blush-deep": "#C98E86",
        maroon: "#3E0E12",
        "maroon-soft": "#5A1A1E",
        ink: "#2A211A",
        "warm-black": "#1A130D",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-marcellus)", "Georgia", "serif"],
        sans: ["var(--font-jost)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.35em",
        wide2: "0.18em",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(110deg, #A47E2B 0%, #E8D2A6 25%, #F0DCA8 45%, #C9A24B 60%, #A47E2B 100%)",
        "radial-glow":
          "radial-gradient(circle at center, rgba(240,220,168,0.35) 0%, rgba(201,162,75,0.08) 40%, transparent 70%)",
        "veil":
          "linear-gradient(180deg, rgba(26,19,13,0.55) 0%, rgba(26,19,13,0.15) 40%, rgba(26,19,13,0.55) 100%)",
      },
      boxShadow: {
        glass: "0 8px 40px rgba(42,33,26,0.18), inset 0 1px 0 rgba(255,255,255,0.4)",
        gold: "0 0 30px rgba(201,162,75,0.45)",
        "gold-lg": "0 0 80px rgba(232,210,166,0.55)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.85" },
          "55%": { opacity: "0.92" },
          "70%": { opacity: "0.78" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        flicker: "flicker 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
