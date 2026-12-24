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
          DEFAULT: '#FAFAFA',
          dark: '#09090B',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F4F4F5',
          dark: '#111114',
          darkMuted: '#18181B',
        },
        ink: {
          DEFAULT: '#09090B',
          secondary: '#3F3F46',
          muted: '#71717A',
          dark: '#FAFAFA',
          darkSecondary: '#A1A1AA',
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
        card: '0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px -12px rgba(9, 9, 11, 0.08)',
        'card-hover': '0 12px 32px -12px rgba(79, 70, 229, 0.2), 0 0 0 1px rgba(99, 102, 241, 0.28)',
        elevated: '0 24px 64px -16px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
