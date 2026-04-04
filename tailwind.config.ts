import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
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
