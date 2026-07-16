/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cobalt: {
          DEFAULT: '#1F2D6B',
          dark: '#141F4D',
          light: '#2C3E8F',
        },
        sunburst: '#FFD400',
        citrus: '#F5821F',
        mango: '#FFB627',
        cream: '#FFF8ED',
        ink: '#12142B',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        body: ['"General Sans"', '"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'brush-yellow': "url('/assets/brush-texture.svg')",
      },
      keyframes: {
        drip: {
          '0%': { transform: 'translateY(-10px)', opacity: 0 },
          '30%': { opacity: 1 },
          '100%': { transform: 'translateY(120px)', opacity: 0 },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        drip: 'drip 2.4s ease-in infinite',
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
