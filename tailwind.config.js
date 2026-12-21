/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        solar: {
          blue: '#0B3B75',
          sky: '#0088CC',
          green: '#3A9D23',
          amber: '#F59E0B',
          dark: '#0F172A',
        },
      },
    },
  },
  plugins: [],
};
