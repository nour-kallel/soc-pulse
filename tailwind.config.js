/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        soc: {
          bg: '#0b1120',
          panel: '#111827',
          border: '#1e293b',
          accent: '#6366f1',
        },
      },
    },
  },
  plugins: [],
};