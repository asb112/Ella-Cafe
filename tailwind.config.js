/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
    },
  },
  plugins: [],
};/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        italianno: ['Italianno', 'cursive'],
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eaf2ff',
          100: '#d6e4ff',
          200: '#adc8ff',
          300: '#bfd3fe',
          400: '#4d7cff',   
          500: '#213e7d',   
          600: '#1d2f58',
          700: '#11358a',
          800: '#0b2561',
          900: '#061739',  
        },
        accent: {
          100: '#eef6ff',
          200: '#cfe2ff',
          300: '#9ec5ff',
        },
        background: {
          light: '#ffffff',
          soft: '#f7faff',
        },
      },
    },
  },
  plugins: [],
};