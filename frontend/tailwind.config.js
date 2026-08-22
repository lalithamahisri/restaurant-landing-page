/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luna: {
          bg: '#0C0C0D',
          surface: '#141416',
          card: '#18181B',
          border: '#27272A',
          borderLight: '#3F3F46',
          gold: '#C5A880',
          goldHover: '#D8BD97',
          goldDark: '#9E7E56',
          goldMuted: 'rgba(197, 168, 128, 0.15)',
          cream: '#FAF8F5',
          creamMuted: '#E2DDD5',
          mutedText: '#A1A1AA',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        widestPlus: '0.25em',
        luxury: '0.15em',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 20px 0 rgba(197, 168, 128, 0.08)',
        'gold-glow': '0 0 25px rgba(197, 168, 128, 0.25)',
      },
    },
  },
  plugins: [],
}
