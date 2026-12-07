/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#43A047",
          greenDark: "#2E7D32",
          greenLight: "#E8F5E9",
          charcoal: "#1C1C1E",
          gray: "#F5F5F5",
          border: "#E2E2E4",
          gold: "#FBC02D",
          purple: "#5E35B1",
          ink: "#101512",
        },
      },
      keyframes: {
        "slide-progress": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
