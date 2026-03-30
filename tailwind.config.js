/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        stone: {
          25: '#fdfcfb',
        },
      },
      fontFamily: {
        sans: [
          'Inter', 'Hiragino Sans', '"Hiragino Kaku Gothic ProN"',
          'system-ui', 'sans-serif',
        ],
        japanese: [
          'Hiragino Sans', '"Hiragino Kaku Gothic ProN"',
          '"Noto Sans JP"', 'sans-serif',
        ],
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'slide-down': 'slide-down 0.25s ease-out',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
