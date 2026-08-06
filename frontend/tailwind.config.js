/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dae7ff',
          200: '#bcd4ff',
          300: '#8db8ff',
          400: '#5892ff',
          500: '#2f6bff',
          600: '#1a4bf0', // core brand blue
          700: '#153bd0',
          800: '#1631a8',
          900: '#172c85',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f6f8fc',
          border: '#e6eaf2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)',
        cardHover: '0 4px 12px rgba(16, 24, 40, 0.08)',
      },
    },
  },
  plugins: [],
};
