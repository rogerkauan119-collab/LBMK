/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#172EB9',
          dark: '#0E1D7A',
          light: '#CFD6FF',
        },
        accent: {
          DEFAULT: '#FDBA5A',
          hover: '#F59E0B',
        },
        lime: {
          DEFAULT: '#CEFFAD',
        },
        arcade: {
          bg: '#0A0E1A',
          cyan: '#22D3EE',
        },
        surface: {
          light: '#FFFFFF',
          warm: '#E8E7E3',
          ink: '#3A3A3A',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', '"Chakra Petch"', 'sans-serif'],
        pixel: ['"Chakra Petch"', 'monospace'],
        body: ['"Rajdhani"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        neo: '0 8px 24px -6px rgba(14, 29, 122, 0.12), 2px 2px 0px rgba(58, 58, 58, 0.75)',
        'neo-lg': '0 14px 32px -8px rgba(14, 29, 122, 0.16), 3px 3px 0px rgba(58, 58, 58, 0.8)',
        'neo-sm': '0 4px 12px -2px rgba(14, 29, 122, 0.08), 1.5px 1.5px 0px rgba(58, 58, 58, 0.65)',
        'neo-yellow': '0 10px 28px -6px rgba(253, 186, 90, 0.28), 2px 2px 0px #FDBA5A',
        'neo-cyan': '0 10px 28px -6px rgba(34, 211, 238, 0.25), 2px 2px 0px #22D3EE',
      },
    },
  },
  plugins: [],
};
