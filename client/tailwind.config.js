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
          100: '#f5ebe6',
          200: '#e8d8d0',
          300: '#d7beb3',
          400: '#be998a',
          500: '#a37766',
          600: '#8c5f4f',
          700: '#734c3e',
          800: '#5e3f34',
          900: '#4e352d',
          950: '#2b1a15',
          primary: '#734c3e',
        },
        // The Three Core Space Identity Palettes
        support: {
          light: '#f0fdf4',
          subtle: '#dcfce7',
          border: '#bbf7d0',
          DEFAULT: '#16a34a',
          hover: '#15803d',
          dark: '#14532d',
          accent: '#22c55e',
        },
        allies: {
          light: '#eff6ff',
          subtle: '#dbeafe',
          border: '#bfdbfe',
          DEFAULT: '#2563eb',
          hover: '#1d4ed8',
          dark: '#1e3a8a',
          accent: '#3b82f6',
        },
        learning: {
          light: '#faf5ff',
          subtle: '#f3e8ff',
          border: '#e9d5ff',
          DEFAULT: '#9333ea',
          hover: '#7e22ce',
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
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'elevated': '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-down': 'slideDown 0.25s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
