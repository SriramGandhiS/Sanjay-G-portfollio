/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"PP Neue Montreal"', 'Inter', 'sans-serif'],
        serif: ['"PP Mondwest"', '"Young Serif"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'btn-primary': '0px 1px 2px 0px rgba(5,26,36,0.1), 0px 4px 4px 0px rgba(5,26,36,0.09), 0px 9px 6px 0px rgba(5,26,36,0.05), 0px 17px 7px 0px rgba(5,26,36,0.01), 0px 26px 7px 0px rgba(5,26,36,0), inset 0px 2px 8px 0px rgba(255,255,255,0.5)',
        'btn-primary-dark': '0px 1px 2px 0px rgba(0,0,0,0.5), 0px 4px 4px 0px rgba(0,0,0,0.45), 0px 9px 6px 0px rgba(0,0,0,0.25), inset 0px 1px 2px 0px rgba(255,255,255,0.15)',
        'btn-secondary': '0px 0px 0px 0.5px rgba(0,0,0,0.05), 0px 4px 30px rgba(0,0,0,0.08)',
        'btn-secondary-dark': '0px 0px 0px 0.5px rgba(255,255,255,0.1), 0px 4px 30px rgba(0,0,0,0.4)',
        'card': '0 4px 16px rgba(0,0,0,0.08)',
        'card-dark': '0 4px 24px rgba(0,0,0,0.4)',
        'nav': '0px 4px 30px rgba(0,0,0,0.1)',
      },
      colors: {
        brand: {
          dark: '#051A24',
          'dark-sec': '#0D212C',
          light: '#F6FCFF',
          'light-sec': '#E0EBF0',
          muted: '#273C46',
        }
      }
    },
  },
  plugins: [],
}
