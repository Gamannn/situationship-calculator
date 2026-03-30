/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0f0f14",
        neonPink: "#ff2e88",
        neonPurple: "#8b5cf6",
      },
    },
  },
  plugins: [],
};