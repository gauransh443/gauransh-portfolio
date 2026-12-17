/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        lime: {
          neon: "#B6FF00",
        },
        muted: "#A1A1AA",
      },
      fontFamily: {
        display: ['"Syne"', "sans-serif"],
        cursive: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Sacramento"', "cursive"],
        mono: ['"JetBrains Mono"', "monospace"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
