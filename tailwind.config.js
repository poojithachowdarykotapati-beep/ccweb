/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        editorial: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#F7F8FB',
          dark: '#0A1529',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#EFF2F8',
          dark: '#10203C',
          darkMuted: '#162A4D',
        },
        ink: {
          DEFAULT: '#0B1A33',
          secondary: '#324665',
          muted: '#61728D',
          dark: '#F5F7FB',
          darkSecondary: '#B6C4DB',
        },
        accent: {
          50: '#F2F5FA',
          100: '#E2E8F4',
          200: '#C4D1E7',
          300: '#9BB0D3',
          400: '#6D8AB8',
          500: '#41639A',
          600: '#27477B',
          700: '#18325C',
          800: '#112547',
          900: '#0B1A33',
        },
        gold: {
          50: '#FCF9F1',
          100: '#F6EED9',
          200: '#EBDAB0',
          300: '#DEC280',
          400: '#CCA658',
          500: '#B88F3F',
          600: '#96722E',
          700: '#745622',
        },
      },
      boxShadow: {
        card: '0 2px 10px -2px rgba(11, 26, 51, 0.05), 0 10px 28px -14px rgba(11, 26, 51, 0.09)',
        'card-hover': '0 14px 36px -12px rgba(11, 26, 51, 0.16), 0 0 0 1px rgba(184, 143, 63, 0.35)',
        elevated: '0 24px 64px -16px rgba(6, 14, 30, 0.45)',
      },
    },
  },
  plugins: [],
};
