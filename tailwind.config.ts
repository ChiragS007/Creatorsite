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
        canvas: "var(--bg-primary)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-surface)",
        cream: "var(--bg-surface)",
        shell: "var(--bg-primary)",
        inverse: "var(--bg-inverse)",
        "surface-dark": "var(--bg-accent)",
        ink: "var(--color-text)",
        muted: "var(--color-text-muted)",
        label: "var(--color-text-light)",
        line: "var(--color-border)",
        "line-dark": "var(--color-border-dark)",
        accent: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          deep: "var(--color-primary-hover)",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "ui-serif", "serif"],
        heading: ["var(--font-body)", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "Georgia", "ui-serif", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        site: "80rem",
        /** Primary marketing column (1200px) */
        section: "1200px",
        prose: "42rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
        "token-sm": "var(--radius-sm)",
        "token-md": "var(--radius-md)",
        "token-lg": "var(--radius-lg)",
        "token-xl": "var(--radius-xl)",
      },
      boxShadow: {
        soft: "var(--shadow-card)",
        lift: "var(--shadow-float)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        bento: "var(--shadow-card)",
        float: "var(--shadow-float)",
      },
    },
  },
  plugins: [],
};
export default config;
