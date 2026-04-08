/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0f172a',    // Bleu foncé
          DEFAULT: '#1e293b',  // Bleu moyen
          light: '#334155',    // Bleu clair
        },
        accent: {
          DEFAULT: '#f59e0b',  // Jaune/or
          dark: '#d97706',
        },
        secondary: {
          dark: '#1f2937',     // Gris foncé
          DEFAULT: '#374151',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
