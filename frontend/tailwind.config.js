/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F1115',
        'card-bg': '#161A22',
        border: '#232A36',
        'primary-navy': '#0B1F3B',
        'accent-green': '#39FF88',
        'text-main': '#EAEAEA',
        'text-muted': '#9AA4B2',
        warning: '#FFB020',
        danger: '#FF4D4D',
        info: '#3FA9F5'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
