/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: '#8B6F47',
        darkBrown: '#5C4A32',
        cream: '#F9F7F4',
        green: '#6B8E6E',
      }
    },
  },
  plugins: [],
}