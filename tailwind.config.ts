import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F766E", // Deep Pine / Teal 700
          hover: "#115E59",   // Teal 800
          light: "#2DD4BF",   // Teal 400
        },
        canvas: {
          light: "#FAF9F6",   // Warm Ivory
          dark: "#111110",    // Deep Warm Charcoal
        },
        surface: {
          light: "#FFFFFF",
          dark: "#191816",
        },
        subtle: {
          light: "#F3F1EC",
          dark: "#22211E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-newsreader)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
