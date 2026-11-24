/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blush: '#E8A6B8',
          'blush-50': '#FDF5F7',
          'blush-100': '#FCE7ED',
          'blush-200': '#F9CBD7',
          'blush-300': '#F4A6B8',
          cream: '#F7EBDD',
          'cream-50': '#FFFDF9',
          'cream-100': '#FAF4EC',
          'cream-200': '#F5EADB',
          'deep-pink': '#D94D7D',
          'deep-pink-dark': '#C03668',
          'deep-pink-light': '#F3729D',
          cocoa: '#8B6258',
          'cocoa-dark': '#4A322C',
          'cocoa-light': '#A7837A',
          gold: '#E5B869',
          'gold-dark': '#C99742',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        'soft-pink': '0 8px 30px -4px rgba(232, 166, 184, 0.35)',
        'glow-pink': '0 0 25px rgba(217, 77, 125, 0.25)',
        'card': '0 4px 20px -2px rgba(139, 98, 88, 0.08), 0 2px 6px -1px rgba(217, 77, 125, 0.05)',
        'luxury': '0 15px 45px -10px rgba(139, 98, 88, 0.12), 0 5px 15px -3px rgba(217, 77, 125, 0.08)',
      },
      backgroundImage: {
        'pink-ribbon': 'linear-gradient(135deg, #E8A6B8 0%, #D94D7D 50%, #C03668 100%)',
        'cream-gradient': 'linear-gradient(180deg, #FFFDF9 0%, #FAF4ED 100%)',
        'soft-pearl': 'linear-gradient(135deg, #FFFFFF 0%, #FDF7F8 50%, #FAF1F4 100%)',
        'gold-badge': 'linear-gradient(135deg, #FBE09A 0%, #E5B869 50%, #C99742 100%)',
      }
    },
  },
  plugins: [],
}
