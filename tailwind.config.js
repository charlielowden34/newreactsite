/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        muted: "#64748b",
        brand: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
        },
        surface: "#f8fafc",
        line: "#e2e8f0",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Segoe UI",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.04)",
        card: "0 18px 45px -24px rgba(15, 23, 42, 0.22)",
        float: "0 34px 70px -34px rgba(15, 23, 42, 0.3)",
      },
      borderRadius: {
        card: "16px",
        shell: "22px",
      },
    },
  },
  plugins: [],
};
