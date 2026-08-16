/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDF7",
        ink: "#171717",
        orange: { DEFAULT: "#F28B28", dark: "#D86F17", light: "#FFE0C2" },
        blue: { DEFAULT: "#2879D7", dark: "#1B5DAA", light: "#DDEBFF" },
        cyan: { DEFAULT: "#65C9D8", dark: "#319BAE", light: "#DFF7FA" },
        yellow: { DEFAULT: "#FFC928", dark: "#D39E00", light: "#FFF0B8" },
        line: "rgba(23,23,23,.18)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
