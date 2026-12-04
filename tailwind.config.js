/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#20352b",
        leaf: "#367a56",
        cream: "#f7f7f2",
      },
      boxShadow: {
        card: "0 16px 45px rgba(32, 53, 43, 0.07)",
      },
    },
  },
  plugins: [],
};
