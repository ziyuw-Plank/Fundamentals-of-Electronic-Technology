/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0c1a26',
          50: '#f4f7f9',
          100: '#e5ecf1',
          200: '#c7d5df',
          300: '#9bb1c2',
          400: '#69879d',
          500: '#48677d',
          600: '#365165',
          700: '#2b4152',
          800: '#1c2e3d',
          900: '#0c1a26',
          950: '#07111a',
        },
        paper: {
          DEFAULT: '#f4f0e6',
          50: '#fbf9f4',
          100: '#f8f5ee',
          200: '#f1ece0',
          300: '#e8e1d1',
          400: '#d9d0bc',
        },
        signal: {
          DEFAULT: '#ee5b2b',
          light: '#ff7a4d',
          dark: '#c84016',
          soft: '#fde6dc',
        },
        current: {
          DEFAULT: '#0b7d79',
          light: '#16a39d',
          dark: '#075b58',
          soft: '#d9f0ee',
        },
        volt: {
          DEFAULT: '#e8a520',
          light: '#f6c453',
          dark: '#a56f0b',
          soft: '#fcf0cf',
        },
        logic: {
          DEFAULT: '#3d5bd9',
          light: '#6c86f2',
          dark: '#273b9e',
          soft: '#e3e8fc',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', '"Noto Sans SC Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Noto Sans SC Variable"', '"Space Grotesk Variable"', '"PingFang SC"', '"Hiragino Sans"', '"Malgun Gothic"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(12,26,38,0.08), 0 14px 34px -18px rgba(12,26,38,0.28)',
        lift: '0 2px 0 0 rgba(12,26,38,0.1), 0 28px 50px -22px rgba(12,26,38,0.38)',
        glow: '0 0 28px rgba(238,91,43,0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        dash: {
          to: { strokeDashoffset: '-48' },
        },
        sweep: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 92%, 100%': { opacity: '1' },
          '95%': { opacity: '0.35' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.2s ease-in-out infinite',
        dash: 'dash 1.2s linear infinite',
        sweep: 'sweep 2.8s ease-in-out infinite',
        'fade-up': 'fadeUp .55s cubic-bezier(.22,1,.36,1) both',
        blink: 'blink 3.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
