/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        paper: '#FBF9F3',
        ink: '#18211B',
        muted: '#5C685F',
        line: '#DCD6C7',
        forest: {
          50: '#F2F7F4',
          100: '#E4EFE8',
          200: '#CBDFD5',
          300: '#A2C5B4',
          400: '#6FA48E',
          500: '#43826A',
          600: '#316A53',
          700: '#255743',
          800: '#1C4835',
          900: '#153A2B',
          950: '#0E241B',
        },
        accent: {
          DEFAULT: '#BC5F2A',
          dark: '#8F421B',
          light: '#E8C7AE',
          soft: '#F4E4D7',
        },
        gold: {
          DEFAULT: '#B9922F',
          soft: '#EADCB0',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
      },
      maxWidth: {
        shell: '1180px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(14, 36, 27, 0.04), 0 18px 40px -28px rgba(14, 36, 27, 0.35)',
        lift: '0 2px 4px rgba(14, 36, 27, 0.05), 0 24px 48px -24px rgba(14, 36, 27, 0.25)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(12px) scale(0.985)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'toast-in': 'toast-in 0.28s cubic-bezier(0.22, 1, 0.36, 1) both',
        'modal-in': 'modal-in 0.24s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
