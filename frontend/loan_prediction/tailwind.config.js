/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#080c14', 900: '#0d1424', 800: '#111d35',
          700: '#162344', 600: '#1e2f55', 500: '#253869',
        },
        gold: { 400: '#f0c060', 500: '#d4a72c', 600: '#b8911a' },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}