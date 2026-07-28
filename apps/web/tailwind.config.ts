import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--ell-bg)",
        ink: "var(--ell-ink)",
        rule: "var(--ell-rule)",
        brand: "var(--ell-brand)",
        "brand-quiet": "var(--ell-brand-quiet)"
      },
      fontFamily: {
        display: ["var(--ell-font-display)"],
        sans: ["var(--ell-font-sans)"],
        mono: ["var(--ell-font-mono)"]
      },
      maxWidth: {
        prose: "42rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
