import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        obsidian: "#0b0a0d",
        surface: "#141117",
        wine: {
          DEFAULT: "#6b122b",
          deep: "#3d0a19",
          mid: "#591025",
          light: "#921b3d",
        },
        blush: {
          DEFAULT: "#f7b8cc",
          soft: "#fce3ec",
          muted: "#d895aa",
        },
        ash: {
          DEFAULT: "#8d868c",
          dark: "#262226",
          light: "#cbc4c9",
        },
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "marquee-reverse": "marquee-reverse 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
