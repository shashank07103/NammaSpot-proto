/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bengaluru: {
          yellow: '#FFDE00', // Auto yellow
          red: '#D32F2F',    // Karnataka flag red
          green: '#00843D',  // Garden City green
          metro: '#7B2CBF',  // Namma Metro Purple
          slate: '#0F172A',
          amber: '#F59E0B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
