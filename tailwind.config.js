/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#F6F7F9',
          dark: '#0C0E14',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F0F2F5',
          dark: '#141720',
          darkMuted: '#1B1F2B',
        },
        ink: {
          DEFAULT: '#111827',
          secondary: '#4B5563',
          muted: '#6B7280',
          dark: '#F3F4F6',
          darkSecondary: '#9CA3AF',
        },
        accent: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          500: '#3B5BDB',
          600: '#2B4ACB',
          700: '#1E3A8A',
          800: '#172E6E',
          900: '#10204D',
        },
        amberwarm: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          600: '#B45309',
          700: '#92400E',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 24, 39, 0.04), 0 1px 3px rgba(17, 24, 39, 0.05)',
        'card-hover': '0 4px 12px rgba(17, 24, 39, 0.06), 0 1px 3px rgba(17, 24, 39, 0.04)',
        elevated: '0 12px 32px rgba(17, 24, 39, 0.12)',
      },
    },
  },
  plugins: [],
};
