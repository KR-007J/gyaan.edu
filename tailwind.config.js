/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#14120E',
        surface: {
          DEFAULT: '#1C1A15',
          card: '#1C1A15',
          elevated: '#24221C',
          highlight: '#2C2922',
          border: 'rgba(237, 232, 226, 0.08)',
        },
        claude: {
          terracotta: '#CC785C',
          clay: '#D97757',
          sand: '#EDE8E2',
          muted: '#9E978E',
          sage: '#4EA37E',
          gold: '#D4A359',
          border: 'rgba(237, 232, 226, 0.08)',
        }
      },
      fontFamily: {
        serif: ['Newsreader', 'Instrument Serif', 'Georgia', 'serif'],
        display: ['Newsreader', 'Instrument Serif', 'serif'],
        sans: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
