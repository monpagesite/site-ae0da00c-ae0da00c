/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B5E3F',
        secondary: '#2D7A54',
        accent: '#FF6B35',
        background: '#FAF8F5',
        surface: '#F0EDE8',
        text: '#1A1A1A',
        'text-muted': '#6B6B6B',
        border: '#E0DDD8',
        success: '#2D7A54',
      },
      fontFamily: {
        serif: ['Crimson Pro', 'Noto Sans Tamil', 'serif'],
        sans: ['Inter', 'Noto Sans Tamil', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
    },
  },
  plugins: [],
}
