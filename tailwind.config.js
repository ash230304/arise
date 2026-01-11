/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#0a0a0a',
        primary: '#d4af37', // Gold-ish
        secondary: '#f5f5f5',
        accent: '#2a2a2a',
      },
    },
  },
  plugins: [],
}
