/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        shadow: {
          950: "#080a12",
          900: "#0b0e18",
          850: "#101422",
          800: "#151a2a",
          700: "#222941",
          violet: "#9671f7",
          cyan: "#5bd5e7",
        },
      },
      boxShadow: {
        glow: "0 0 32px rgba(150, 113, 247, 0.16)",
      },
    },
  },
  plugins: [],
};
