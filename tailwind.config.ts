import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#F8F4EA',
          100: '#F2EBDD',
          200: '#E8D9B8',
          300: '#DCCBA5',
        },
        champagne: {
          100: '#F4EBD9',
          200: '#E8D9B8',
          300: '#D8C38F',
          400: '#C4A676',
        },
        gold: {
          bright: '#E6D6B2',
          champagne: '#C9AD72',
          antique: '#B69A5B',
          burnished: '#8C7443',
          deep: '#5E4B2C',
        },
        blush: {
          100: '#F4E4E1',
          200: '#D9B6B2',
          300: '#C99794',
        },
        rose: {
          muted: '#C68B8D',
          dusty: '#A9696D',
        },
        burgundy: {
          600: '#762837',
          700: '#5D1B28',
          800: '#481421',
          900: '#36101A',
        },
        sage: {
          100: '#DDE2D5',
          300: '#AEB8A2',
          500: '#78856C',
          700: '#55614B',
        },
        ink: {
          primary: '#3C312D',
          secondary: '#51463F',
          muted: '#7C7068',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'antique-foil':
          'linear-gradient(135deg, #7C5D29 0%, #B7924F 24%, #E8D29D 48%, #B38D48 72%, #705221 100%)',
        'champagne-veil':
          'linear-gradient(180deg, rgba(251, 248, 241, 0.98) 0%, rgba(244, 235, 217, 0.94) 100%)',
        'parchment-sheen':
          'radial-gradient(ellipse at 50% 0%, rgba(255, 252, 245, 0.9) 0%, rgba(246, 239, 226, 0.95) 60%, rgba(235, 223, 200, 0.98) 100%)',
      },
      boxShadow: {
        parchment:
          '0 28px 70px -26px rgba(49, 11, 19, 0.18), 0 8px 24px -8px rgba(166, 127, 62, 0.14)',
        'scroll-cylinder':
          '0 20px 44px -10px rgba(42, 28, 25, 0.34), inset 0 1px 0 rgba(255, 251, 242, 0.7)',
        'seal-wax':
          '0 10px 24px -6px rgba(49, 11, 19, 0.45), inset 0 2px 4px rgba(234, 211, 156, 0.55)',
      },
    },
  },
  plugins: [],
};

export default config;
