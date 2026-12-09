/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ["DM Sans", "sans-serif"], display: ["Manrope", "sans-serif"] },
    colors: { forest: "#14532d", leaf: "#2f855a", cream: "#f7f8f2" },
    boxShadow: { soft: "0 18px 50px rgba(20, 83, 45, .09)" }
  }},
  plugins: []
};