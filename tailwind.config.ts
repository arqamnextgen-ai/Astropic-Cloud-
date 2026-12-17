import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#fbfbf9",
          muted: "#f4f4f0",
          card: "#ffffff",
          subtle: "#eaeae5",
        },
        navy: {
          DEFAULT: "#0f172a",
          secondary: "#334155",
          muted: "#64748b",
          light: "#94a3b8",
        },
        crimson: {
          DEFAULT: "#8b0000",
          hover: "#700000",
          light: "#991b1b",
          subtle: "rgba(139, 0, 0, 0.06)",
          border: "rgba(139, 0, 0, 0.18)",
        },
        azure: {
          DEFAULT: "#0284c7",
          hover: "#0369a1",
          light: "#38bdf8",
          subtle: "rgba(2, 132, 199, 0.08)",
          border: "rgba(2, 132, 199, 0.22)",
        },
        hairline: {
          DEFAULT: "rgba(15, 23, 42, 0.07)",
          medium: "rgba(15, 23, 42, 0.12)",
          strong: "rgba(15, 23, 42, 0.18)",
        },
      },
      fontFamily: {
        serif: ["var(--font-bodoni-moda)", "Bodoni Moda", "Didot", "Cinzel", "Georgia", "serif"],
        sans: ["var(--font-tenor-sans)", "Tenor Sans", "Plus Jakarta Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "Fira Code", "monospace"],
      },
      boxShadow: {
        prestige: "0 10px 30px -10px rgba(15, 23, 42, 0.05), 0 20px 40px -15px rgba(139, 0, 0, 0.03)",
        card: "0 2px 10px rgba(15, 23, 42, 0.03), 0 1px 3px rgba(15, 23, 42, 0.02)",
        floating: "0 20px 40px -12px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
