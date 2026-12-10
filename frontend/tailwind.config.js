/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cinema: { 900: '#0a0a0f', 800: '#12121a', 700: '#1a1a26', 600: '#24243a' },
        accent: { DEFAULT: '#e50914', soft: '#ff3b3b' },
        gold: '#f5c518',
      },
      fontFamily: { display: ['"Bebas Neue"', 'sans-serif'], body: ['Inter', 'sans-serif'] },
    },
  },
  plugins: [],
};
