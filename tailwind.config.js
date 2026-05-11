/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#183c5c', // Bootstrap primary-ish / body bg
          dark: '#183c55',    // Navbar bg
          darker: '#101c2c',  // Footer bg
        },
        accent: {
          DEFAULT: '#e74c3c', // Main red color
          light: '#e08898',   // Border color for inputs
        },
      },
      borderRadius: {
        'custom': '0 12px 0 0', // The specific border radius used in buttons
      },
    },
  },
  plugins: [],
}
