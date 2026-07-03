/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E0D0C",
        surface: "#1B1815",
        gold: "#B8934A",
        champagne: "#E4CFA0",
        ivory: "#F3EDE1",
        copper: "#8C5A44",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
}
