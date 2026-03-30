import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "pastel-blue": "#A8D5E5",
        "vibrant-orange": "#FF6B35",
      },
        fontFamily: {
        andika: ["var(--font-andika)", "sans-serif"],
      },
      letterSpacing: {
        wide: "0.1em",
      },
    },
  },
  plugins: [],
};

export default config;
