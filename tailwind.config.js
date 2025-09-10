/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0052CC',
        primaryLight: '#E6F0FF',
        primaryDark: '#003D99',
        darkText: '#1A1A1A',
        lightText: '#7A7A7A',
      },
    },
  },
  plugins: [],
}
