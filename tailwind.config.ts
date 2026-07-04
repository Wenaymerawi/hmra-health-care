import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0A1128",
          900: "#0F1B3C",
          800: "#152452",
          700: "#1C2F66",
        },
        gold: {
          400: "#E8C468",
          500: "#D4A93A",
          600: "#B8892A",
        },
        clay: {
          500: "#C9744E",
        },
        sage: {
          500: "#6E8B6E",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;
