import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#07070a",
        carbon: { 900: "#0b0b10", 800: "#111117", 700: "#17171f", 600: "#20202a", 500: "#2c2c38" },
        crimson: { 300: "#ff8a94", 400: "#ff4d5e", 500: "#ff2a3d", 600: "#e0122a", 700: "#a80d20", 900: "#3a0710" },
        bone: { 50: "#f4f1ec", 200: "#d6d3ce", 400: "#9a98a3", 600: "#66646f" },
        ember: "#ff7a45",
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,42,61,.25), 0 0 40px -8px rgba(255,42,61,.45)",
        "glow-sm": "0 0 24px -6px rgba(255,42,61,.55)",
      },
      keyframes: {
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
        blink: { "0%,49%": { opacity: "1" }, "50%,100%": { opacity: "0" } },
        pulseDot: { "0%,100%": { opacity: "1", transform: "scale(1)" }, "50%": { opacity: ".4", transform: "scale(.8)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        scan: "scan 6s linear infinite",
        blink: "blink 1s steps(1) infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
