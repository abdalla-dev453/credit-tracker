/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Named "clinical" but warm — avoids sterile hospital-blue default.
        ink: "#1C2A26",
        canvas: "#F7F5F0",
        primary: {
          DEFAULT: "#2F6F5E",
          dark: "#22503F",
          light: "#E7F0EC",
        },
        accent: "#C97B3E",
        warn: "#B3532B",
        danger: "#B0413E",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};