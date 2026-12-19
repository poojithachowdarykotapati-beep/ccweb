/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        editorial: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#F4F8FD',
          dark: '#070C18',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#E6EEF8',
          dark: '#0E172A',
          darkMuted: '#16223B',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#334155',
          muted: '#64748B',
          dark: '#F8FAFC',
          darkSecondary: '#B8C7E0',
        },
        accent: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
      },
      boxShadow: {
        card: '0 4px 24px -6px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 14px 36px -10px rgba(37, 99, 235, 0.25), 0 0 0 1px rgba(56, 189, 248, 0.45)',
        elevated: '0 24px 60px -12px rgba(2, 6, 23, 0.6)',
      },
    },
  },
  plugins: [],
};
