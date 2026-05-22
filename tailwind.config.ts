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
        cream: {
          50: "#FFFCF7",
          100: "#FDF8F2",
          200: "#F5EDE3",
          300: "#EBE0D4",
        },
        sand: {
          DEFAULT: "#E8DFD3",
          dark: "#D4C9BB",
        },
        salmon: {
          DEFAULT: "#E8A598",
          dark: "#D99A8F",
          light: "#F5C4BB",
          soft: "#FFF0EB",
        },
        orange: {
          accent: "#E8A598",
          light: "#F5C4BB",
          soft: "#FFF0EB",
        },
        brown: {
          text: "#3D3229",
          muted: "#8B7355",
          light: "#A69076",
        },
      },
      fontFamily: {
        sans: ["var(--font-noto)", "system-ui", "sans-serif"],
        display: ["var(--font-gowun)", "var(--font-noto)", "sans-serif"],
      },
      borderRadius: {
        card: "1.5rem",
        "card-lg": "1.75rem",
        pill: "9999px",
        btn: "1.25rem",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(61, 50, 41, 0.06)",
        card: "0 8px 32px rgba(217, 154, 143, 0.15)",
        button: "0 6px 20px rgba(217, 154, 143, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
