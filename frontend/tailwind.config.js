/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#080808",        // your premium background
        primary: "#C29D59",     // gold
        light: "#f5f5f5",       // off-white for text
      },
    },
  },
  plugins: [],
};
