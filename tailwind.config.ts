import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-bg)",
        surface: "var(--color-surface)",
        elevated: "var(--color-surface)",
        cream: "var(--color-surface)",
        shell: "var(--color-bg)",
        ink: "var(--color-text-primary)",
        muted: "var(--color-text-secondary)",
        label: "var(--color-text-tertiary)",
        line: "var(--color-border)",
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          deep: "var(--color-accent-hover)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        heading: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "ui-serif", "serif"],
      },
      maxWidth: {
        site: "80rem",
        /** Primary marketing column (1100px) */
        section: "1100px",
        prose: "42rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
      },
      boxShadow: {
        soft: "0 2px 24px rgba(0, 0, 0, 0.04)",
        lift: "0 24px 64px rgba(0, 0, 0, 0.08)",
        card: "0 1px 0 rgba(0,0,0,0.04), 0 12px 40px rgba(0,0,0,0.06)",
        bento: "0 8px 32px rgba(0, 0, 0, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
