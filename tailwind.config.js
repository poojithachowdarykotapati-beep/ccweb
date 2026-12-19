/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#FDF7FA',
          dark: '#0B0718',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F8EFF7',
          dark: '#140E26',
          darkMuted: '#1E1538',
        },
        ink: {
          DEFAULT: '#1E132F',
          secondary: '#524368',
          muted: '#73658A',
          dark: '#FAF6FF',
          darkSecondary: '#BFAFD6',
        },
        accent: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#E879F9',
          500: '#C026D3',
          600: '#A21CAF',
          700: '#86198F',
          800: '#701A75',
          900: '#4A044E',
        },
      },
      boxShadow: {
        card: '0 6px 24px -6px rgba(30, 19, 47, 0.08)',
        'card-hover': '0 14px 36px -8px rgba(192, 132, 252, 0.28), 0 0 0 1px rgba(251, 113, 133, 0.3)',
        elevated: '0 24px 60px -12px rgba(8, 3, 20, 0.55)',
      },
    },
  },
  plugins: [],
};
