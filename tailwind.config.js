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
          DEFAULT: '#F4F8F4',
          dark: '#06100D',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#E6EFE8',
          dark: '#0B1915',
          darkMuted: '#122620',
        },
        ink: {
          DEFAULT: '#0E1F1A',
          secondary: '#2D453D',
          muted: '#597269',
          dark: '#F1FAF5',
          darkSecondary: '#A8C4B9',
        },
        accent: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        },
        gold: {
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
      },
      boxShadow: {
        card: '0 6px 28px -8px rgba(6, 30, 22, 0.1)',
        'card-hover': '0 16px 40px -12px rgba(16, 185, 129, 0.28), 0 0 0 1px rgba(251, 191, 36, 0.35)',
        elevated: '0 24px 64px -12px rgba(2, 12, 9, 0.68)',
      },
    },
  },
  plugins: [],
};
