/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        taverna: {
          900: '#141F26',
          800: '#1B2B34',
          700: '#243845',
          600: '#2F4757',
        },
        pergaminho: '#EADFC6',
        ouro: { 400: '#E8B04A', 500: '#D99A2B', 600: '#B87D1B' },
        sangue: { 500: '#C94A5B', 600: '#B83A4B', 700: '#8F2B3A' },
        musgo: { 400: '#7FAE55', 500: '#5E8C3A', 700: '#3F6125' },
      },
      fontFamily: {
        titulo: ['"Almendra SC"', 'Georgia', 'serif'],
        corpo: ['"Alegreya Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
