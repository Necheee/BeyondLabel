/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#b89283',
          600: '#9d7363',
          700: '#7d594b',
          800: '#5e4136',
          900: '#412d25',
          primary: '#7d594b',
        },
        // The Three Core Space Identity Palettes
        support: {
          light: '#f0fdf4',
          subtle: '#dcfce7',
          DEFAULT: '#15803d',
          dark: '#14532d',
          accent: '#22c55e',
        },
        allies: {
          light: '#eff6ff',
          subtle: '#dbeafe',
          DEFAULT: '#1d4ed8',
          dark: '#1e3a8a',
          accent: '#3b82f6',
        },
        learning: {
          light: '#faf5ff',
          subtle: '#f3e8ff',
          DEFAULT: '#7e22ce',
          dark: '#581c87',
          accent: '#a855f7',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
