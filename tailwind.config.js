/** @type {import('tailwindcss').Config} */
export default {
  // ✅ Enable dark mode using class
  darkMode: "class",

  // ✅ Specify where Tailwind should look for classes
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // optional custom colors for your library system
        primary: {
          light: "#93C5FD", // light blue
          DEFAULT: "#3B82F6", // main blue
          dark: "#1E3A8A", // dark blue
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"], // modern clean font
      },
    },
  },

  plugins: [],
};
