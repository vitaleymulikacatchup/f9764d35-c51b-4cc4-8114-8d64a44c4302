/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bitso-blue': '#5B6EF5',
        'bitso-purple': '#A8B5FF',
        'bitso-light-purple': '#E8EBFF',
        'bitso-gray': '#6B7280',
        'bitso-light-gray': '#F3F4F6',
        'bitso-beige': '#E5DDD5'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #E8EBFF 0%, #A8B5FF 100%)'
      }
    },
  },
  plugins: [],
}