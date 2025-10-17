/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      animation: {
        'slide-in-from-left': 'slide-in-from-left 1.2s ease-out',
        'slide-in-from-right': 'slide-in-from-right 1.2s ease-out',
        'slide-out-right': 'slide-out-right 0.6s ease-in-out',
        'slide-out-left': 'slide-out-left 0.6s ease-in-out',
        'bounce-right': 'bounce-right 0.6s ease-in-out',
        'bounce-left': 'bounce-left 0.6s ease-in-out',
        'gentle-glow': 'gentle-glow 1.5s ease-in-out',
      },
      keyframes: {
        'slide-in-from-left': {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '50%': { opacity: '0.7', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '50%': { opacity: '0.7', transform: 'translateX(10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-out-right': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '50%': { transform: 'translateX(10px)', opacity: '0.7' },
          '100%': { transform: 'translateX(20px)', opacity: '0.5' },
        },
        'slide-out-left': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '50%': { transform: 'translateX(-10px)', opacity: '0.7' },
          '100%': { transform: 'translateX(-20px)', opacity: '0.5' },
        },
        'bounce-right': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(5px)' },
        },
        'bounce-left': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-5px)' },
        },
      },
    },
  },
  plugins: [],
}