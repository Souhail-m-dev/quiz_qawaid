/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Couleurs pilotées par variables CSS (App.css): sombre par défaut (admin),
        // clair dans la portée .sheet (surfaces publiques).
        primary: { DEFAULT: 'rgb(var(--c-primary) / <alpha-value>)', light: 'rgb(var(--c-primary-light) / <alpha-value>)' },
        accent: { DEFAULT: 'rgb(var(--c-accent) / <alpha-value>)', light: 'rgb(var(--c-accent-light) / <alpha-value>)' },
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        beige: 'rgb(var(--c-beige) / <alpha-value>)',
        white: 'rgb(var(--c-white) / <alpha-value>)',
        ink: 'rgb(var(--c-white) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        correct: 'rgb(var(--c-correct) / <alpha-value>)',
        incorrect: 'rgb(var(--c-incorrect) / <alpha-value>)',
        facile: 'rgb(var(--c-correct) / <alpha-value>)',
        moyenne: 'rgb(var(--c-moyenne) / <alpha-value>)',
        difficile: 'rgb(var(--c-incorrect) / <alpha-value>)'
      },
      fontFamily: {
        display: ['"Noto Serif"', '"Noto Serif Arabic"', 'serif'],
        body: ['Manrope', 'sans-serif'],
        arabic: ['Amiri', 'serif']
      },
      boxShadow: {
        soft: '0 2px 12px rgba(0, 0, 0, 0.3)',
        card: '0 8px 32px rgba(0, 0, 0, 0.4)',
        gold: '0 0 15px rgba(197, 160, 89, 0.2)'
      }
    }
  },
  plugins: []
};
