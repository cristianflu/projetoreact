/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#ffdc04',
        'brand-light': '#fff8cc',
        'brand-dark': '#2c2c2c',
        muted: '#F4F4F4',
      },
    },
  },
  plugins: [],
}