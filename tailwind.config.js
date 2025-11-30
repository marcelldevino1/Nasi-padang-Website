/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],        // default body
        heading: ['Playfair Display', 'serif'], // untuk judul
      },
      colors: {
        gold: '#D4AF37',
        maroon: '#8B0000',
      }
    },
  },
  plugins: [],
}