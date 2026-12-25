/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        editorial: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#F8FAFC',
          dark: '#0B1120',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F1F5F9',
          dark: '#111827',
          darkMuted: '#1E293B',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#334155',
          muted: '#475569',
          dark: '#F8FAFC',
          darkSecondary: '#CBD5E1',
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
          950: '#172554',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px -6px rgba(15, 23, 42, 0.07)',
        'card-hover': '0 12px 30px -10px rgba(29, 78, 216, 0.14), 0 0 0 1px rgba(37, 99, 235, 0.25)',
        elevated: '0 24px 60px -16px rgba(2, 6, 23, 0.45)',
      },
    },
  },
  plugins: [],
};
