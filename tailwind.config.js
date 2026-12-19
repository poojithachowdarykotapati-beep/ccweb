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
          DEFAULT: '#F5F7FF',
          dark: '#060A16',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#EEF2FF',
          dark: '#0D1426',
          darkMuted: '#151E36',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#475569',
          muted: '#64748B',
          dark: '#F8FAFC',
          darkSecondary: '#A5B4CF',
        },
        accent: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(15, 23, 42, 0.06)',
        'card-hover': '0 12px 32px -8px rgba(99, 102, 241, 0.18), 0 0 0 1px rgba(56, 189, 248, 0.25)',
        elevated: '0 24px 60px -12px rgba(0, 0, 0, 0.45)',
        glow: '0 0 28px rgba(56, 189, 248, 0.28)',
      },
    },
  },
  plugins: [],
};
