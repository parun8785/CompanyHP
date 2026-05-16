/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F97316',
          'orange-dark': '#EA580C',
          dark: '#0F0F0F',
          gray: '#1A1A1A',
          'gray-mid': '#2D2D2D',
          'gray-light': '#404040',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        luxury: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
        card: '0 10px 40px -10px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
}
