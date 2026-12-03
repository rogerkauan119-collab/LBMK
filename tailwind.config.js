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
        display: ['"Space Grotesk"', '"Chakra Petch"', 'sans-serif'],
        pixel: ['"Chakra Petch"', '"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', '"Rajdhani"', 'sans-serif'],
        tech: ['"Rajdhani"', '"Inter"', 'sans-serif'],
      },
      boxShadow: {
        neo: '0 1px 2px rgba(23, 46, 185, 0.05), 0 10px 28px -10px rgba(14, 29, 122, 0.12)',
        'neo-lg': '0 4px 12px rgba(23, 46, 185, 0.06), 0 20px 44px -12px rgba(14, 29, 122, 0.16)',
        'neo-sm': '0 1px 2px rgba(23, 46, 185, 0.05), 0 4px 12px -4px rgba(14, 29, 122, 0.10)',
        'neo-yellow': '0 12px 30px -10px rgba(253, 186, 90, 0.35)',
        'neo-cyan': '0 12px 30px -10px rgba(23, 46, 185, 0.25)',
      },
    },
  },
  plugins: [],
};
