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
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
          primary: '#ea580c',
        },
        // The Three Core Space Identity Palettes
        support: {
          light: '#f0fdf4',
          subtle: '#dcfce7',
          border: '#86efac',
          DEFAULT: '#10b981',
          hover: '#059669',
          dark: '#065f46',
          accent: '#34d399',
        },
        allies: {
          light: '#eff6ff',
          subtle: '#dbeafe',
          border: '#93c5fd',
          DEFAULT: '#2563eb',
          hover: '#1d4ed8',
          dark: '#1e3a8a',
          accent: '#60a5fa',
        },
        learning: {
          light: '#faf5ff',
          subtle: '#f3e8ff',
          border: '#d8b4fe',
          DEFAULT: '#8b5cf6',
          hover: '#7c3aed',
          dark: '#5b21b6',
          accent: '#a78bfa',
        },
        warmth: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
        }
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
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
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'elevated': '0 12px 30px -4px rgba(0, 0, 0, 0.08), 0 6px 12px -3px rgba(0, 0, 0, 0.03)',
        'colorful-green': '0 10px 25px -5px rgba(16, 185, 129, 0.25)',
        'colorful-blue': '0 10px 25px -5px rgba(37, 99, 235, 0.25)',
        'colorful-purple': '0 10px 25px -5px rgba(139, 92, 246, 0.25)',
        'colorful-orange': '0 10px 25px -5px rgba(234, 88, 12, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
