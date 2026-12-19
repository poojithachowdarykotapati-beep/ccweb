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
          DEFAULT: '#F8FAFC',
          dark: '#0B0F17',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F1F5F9',
          dark: '#111827',
          darkMuted: '#1E293B',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#475569',
          muted: '#64748B',
          dark: '#F8FAFC',
          darkSecondary: '#94A3B8',
        },
        accent: {
          50: '#EEF7F8',
          100: '#D6ECEF',
          200: '#B0D9E0',
          300: '#7CBEC9',
          400: '#429CAE',
          500: '#1F7A8C',
          600: '#146273',
          700: '#0E4F5E',
          800: '#0B3F4C',
          900: '#082F3A',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 8px 24px -6px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04)',
        elevated: '0 20px 50px -12px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
