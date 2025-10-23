import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d0e5ff',
          500: '#2b6bff',
          600: '#2055d4'
        },
        neutral: {
          50: '#f7f7f7',
          100: '#ececec',
          500: '#4f4f4f',
          900: '#1a1a1a'
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)']
      }
    }
  },
  plugins: []
};

export default config;
