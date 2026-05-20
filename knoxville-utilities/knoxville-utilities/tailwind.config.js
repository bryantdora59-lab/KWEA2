/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        volt: {
          50: '#f0fdf0',
          100: '#dcfce7',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          900: '#14532d',
        },
        ember: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        ink: {
          900: '#0a0e0a',
          800: '#111611',
          700: '#1a221a',
          600: '#253125',
          500: '#3a4a3a',
          400: '#5a6e5a',
          300: '#8a9e8a',
          200: '#bccfbc',
          100: '#e2ede2',
          50: '#f4faf4',
        }
      },
    },
  },
  plugins: [],
}
