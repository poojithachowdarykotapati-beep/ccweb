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
          DEFAULT: '#FAF8F9',
          dark: '#1D101A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#EBE6EB',
          dark: '#2A1826',
          darkMuted: '#3D2437',
        },
        ink: {
          DEFAULT: '#3D2437',
          secondary: '#5B4055',
          muted: '#7B6275',
          dark: '#FAF8F9',
          darkSecondary: '#D8C7D3',
        },
        berry: {
          DEFAULT: '#923961',
          dark: '#75294C',
          light: '#B54E7C',
        },
        ice: {
          DEFAULT: '#96E9EF',
          soft: '#C8F4F7',
          deep: '#53CBD6',
        },
        accent: {
          50: '#FDF2F7',
          100: '#FCE4EF',
          200: '#F6C2D9',
          300: '#E58EB5',
          400: '#C45A88',
          500: '#923961',
          600: '#822F55',
          700: '#6E2647',
          800: '#531D36',
          900: '#3D2437',
        },
      },
      boxShadow: {
        card: '0 4px 24px -6px rgba(61, 36, 55, 0.08)',
        'card-hover': '0 14px 36px -10px rgba(146, 57, 97, 0.22), 0 0 0 1px rgba(150, 233, 239, 0.45)',
        elevated: '0 24px 60px -12px rgba(24, 10, 20, 0.55)',
      },
    },
  },
  plugins: [],
};
