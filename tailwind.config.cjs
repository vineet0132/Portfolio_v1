/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#161013",
        secondary: "#9a7995",
        tertiary: "#2b2024",
        "black-100": "#241a1e",
        "black-200": "#1e161a",
        "white-100": "#f3f3f3",
        maroon: "#6c373a",
        slateblue: "#486999",
        mauve: "#9a7995",
        gold: "#9a7d1d",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};