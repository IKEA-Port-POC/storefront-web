/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'ikea-blue': '#0058a3',
        'ikea-yellow': '#ffdb00',
      },
    },
  },
  plugins: [],
};
