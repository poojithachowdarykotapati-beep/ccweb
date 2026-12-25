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
          DEFAULT: '#F7F1E8',
          dark: '#0C1712',
        },
        surface: {
          DEFAULT: '#FFFCF7',
          muted: '#EFE6D8',
          dark: '#13231B',
          darkMuted: '#1C3126',
        },
        ink: {
          DEFAULT: '#13261C',
          secondary: '#2C4437',
          muted: '#4E6357',
          dark: '#F7F1E8',
          darkSecondary: '#D6C8B4',
        },
        accent: {
          50: '#ECF5EE',
          100: '#D4E8D9',
          200: '#A9D2B4',
          300: '#74B587',
          400: '#46945E',
          500: '#287842',
          600: '#1D6135',
          700: '#164E2B',
          800: '#123F23',
          900: '#0D2F1B',
          950: '#081D11',
        },
        foundation: {
          50: '#FCF9F4',
          100: '#F5EDE0',
          200: '#E8D9C3',
          300: '#D9C2A3',
          400: '#C5A57E',
          500: '#AD865B',
          600: '#8F6A42',
          700: '#6F5030',
        },
        // Remap cool slate grays smoothly to warm foundation-sage neutrals where used
        slate: {
          50: '#FAF5EE',
          100: '#F1E8DA',
          200: '#E2D4C0',
          300: '#CDBA9F',
          400: '#8F8474',
          500: '#5C655E',
          600: '#415248',
          700: '#2A3F34',
          800: '#1D3026',
          900: '#13241B',
          950: '#0B1610',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(19, 38, 28, 0.05), 0 6px 20px -8px rgba(111, 80, 48, 0.10)',
        'card-hover': '0 14px 34px -10px rgba(22, 78, 43, 0.18), 0 0 0 1px rgba(40, 120, 66, 0.28)',
        elevated: '0 24px 60px -16px rgba(11, 22, 16, 0.5)',
      },
    },
  },
  plugins: [],
};
