/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#1A56DB', dark: '#1E3A5F', light: '#EBF5FF' },
      },
    },
  },
  plugins: [],
};
