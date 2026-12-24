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
          DEFAULT: '#FFF2D2',
          dark: '#06333D',
        },
        surface: {
          DEFAULT: '#FFFBF0',
          muted: '#FBE8C2',
          dark: '#0B5261',
          darkMuted: '#0E6375',
        },
        ink: {
          DEFAULT: '#08414D',
          secondary: '#1B5E6C',
          muted: '#4A7F8A',
          dark: '#FFF7E5',
          darkSecondary: '#CBECEB',
        },
        accent: {
          50: '#EAFCFB',
          100: '#C5F6F5',
          200: '#8EECEB',
          300: '#50DFDD',
          400: '#1ECDCB',
          500: '#16B2B0',
          600: '#0F8D92',
          700: '#0B6375',
          800: '#09505F',
          900: '#063A45',
        },
        peach: {
          100: '#FFE8E2',
          200: '#FFD0C5',
          300: '#FDB9A9',
          400: '#F79A85',
          500: '#E87C64',
        },
        cream: {
          50: '#FFFDF7',
          100: '#FFF7E2',
          200: '#FFF2D2',
          300: '#FDE3A7',
        },
      },
      boxShadow: {
        card: '0 8px 30px -10px rgba(11, 99, 117, 0.16)',
        'card-hover': '0 18px 42px -12px rgba(30, 205, 203, 0.34), 0 0 0 1px rgba(253, 185, 169, 0.5)',
        elevated: '0 24px 64px -12px rgba(4, 34, 41, 0.65)',
      },
    },
  },
  plugins: [],
};
