/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        /* ── Light pastel palette ── */
        /* Backgrounds — smoky emerald */
        canvas:   "#FAF8FF",   
        canvas2:  "#F1EDFF",   
        canvas3:  "#EAF6FF",   
        canvas4:  "#EDF9EF",   
        /* Accents */
        sky:    { light: "#BAE6FD", DEFAULT: "#0369A1", deep: "#0EA5E9" },
        mint:   { light: "#99F6E4", DEFAULT: "#15803D", deep: "#14B8A6" },
        lav:    { light: "#DDD6FE", DEFAULT: "#7C3AED", deep: "#7C3AED" },
        blush:  { light: "#FBCFE8", DEFAULT: "#BE185D", deep: "#DB2777" },
        peach:  { light: "#FDE8D7", DEFAULT: "#9A3412", deep: "#EA8A59" },
        gold:   { light: "#FEF08A", DEFAULT: "#92400E", deep: "#D97706" },
        /* Text */
        ink:       "#29243B",   /* primary text */
        inksub:    "#514B63",   /* secondary text */
        inkdim:    "#686176",   /* muted text */
        /* Legacy / kept for compatibility */
        navy:      "#0F172A",
        teal:      { deep: "#0F766E" },
        plum:      "#6D28D9",
        slatebody: "#94A3B8",
        /* Glass surfaces */
        glass: {
          sm: "rgba(255,255,255,0.04)",
          md: "rgba(255,255,255,0.07)",
          lg: "rgba(255,255,255,0.10)",
          border: "rgba(255,255,255,0.10)",
        },
      },
      fontFamily: {
        display: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass:    "0 4px 24px rgba(100,80,145,0.10), 0 1px 2px rgba(100,80,145,0.06), inset 0 1px 0 rgba(255,255,255,0.08)",
        "glass-lg":"0 12px 48px rgba(100,80,145,0.12), 0 4px 16px rgba(100,80,145,0.10), inset 0 1px 0 rgba(255,255,255,0.06)",
        lift:     "0 16px 40px rgba(56,189,248,0.22)",
        "lift-lav":"0 16px 40px rgba(167,139,250,0.22)",
        "glow-sky":"0 0 24px rgba(56,189,248,0.35), 0 0 8px rgba(56,189,248,0.2)",
        "glow-mint":"0 0 24px rgba(94,234,212,0.35), 0 0 8px rgba(94,234,212,0.2)",
        "glow-lav":"0 0 24px rgba(167,139,250,0.35), 0 0 8px rgba(167,139,250,0.2)",
        "glow-pink":"0 0 24px rgba(244,114,182,0.35), 0 0 8px rgba(244,114,182,0.2)",
      },
      backgroundImage: {
        "hero-grad":
          "radial-gradient(55% 70% at 10% 5%, rgba(167,139,250,0.18) 0%, transparent 60%)," +
          "radial-gradient(50% 65% at 85% 10%, rgba(56,189,248,0.15) 0%, transparent 60%)," +
          "radial-gradient(55% 60% at 75% 90%, rgba(244,114,182,0.12) 0%, transparent 60%)," +
          "radial-gradient(50% 55% at 15% 90%, rgba(94,234,212,0.13) 0%, transparent 60%)",
        "grad-sky-lav": "linear-gradient(135deg, #38BDF8 0%, #A78BFA 100%)",
        "grad-mint-sky": "linear-gradient(135deg, #5EEAD4 0%, #38BDF8 100%)",
        "grad-gold-peach": "linear-gradient(135deg, #F5C76A 0%, #FDBA9A 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-10px)" },
        },
        drift: {
          "0%":   { transform: "translate(0,0) rotate(0deg)" },
          "50%":  { transform: "translate(10px,-18px) rotate(4deg)" },
          "100%": { transform: "translate(0,0) rotate(0deg)" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        gradText: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%":     { backgroundPosition: "100% 50%" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.6" },
          "50%":     { opacity: "1" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideLeft: {
          "0%":   { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        revealClip: {
          "0%":   { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0% 0 0)" },
        },
      },
      animation: {
        floaty:     "floaty 7s ease-in-out infinite",
        drift:      "drift 12s ease-in-out infinite",
        marquee:    "marquee 28s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        shimmer:    "shimmer 3s linear infinite",
        gradText:   "gradText 5s ease infinite",
        pulseGlow:  "pulseGlow 3s ease-in-out infinite",
        fadeUp:     "fadeUp 0.7s cubic-bezier(.22,1,.36,1) both",
        slideLeft:  "slideLeft 0.7s cubic-bezier(.22,1,.36,1) both",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(.22,1,.36,1)",
      },
    },
  },
  plugins: [],
};
