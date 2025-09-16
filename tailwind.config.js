/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans KR', 'system-ui', 'sans-serif'],
      },
      colors: {
        black: {
          b1: '#080808',
        },
        main: {
          DEFAULT: '#0B0D70',
          hover: '#080A5C',
        },
        point: {
          basic: '#0B0D70',
          hover: '#2A92FE',
          selected: '#495BFF',
          main: '#000080',
          dark: '#0a0a5c',
          reverse: '#ffff7f',
        },
        second: {
          basic: '#475569', // slate-600
          hover: '#334155', // slate-700
          light: '#64748b', // slate-500
        },
      },
      fontSize: {
        logo: '28px',
        'hero-title': ['2.5rem', { lineHeight: '1.1' }],
        'hero-subtitle': ['1rem', { lineHeight: '1.6' }],
        layout: {
          header: '24px',
          basic: '16px',
          large: '20px',
        },
      },
    },
  },
  plugins: [],
}
