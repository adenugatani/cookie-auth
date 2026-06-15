/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#111111',
          900: '#161616',
          800: '#1e1e1e',
          700: '#2a2a2a',
        },
      },
      fontFamily: {
        heading: ['"Poppins"', 'sans-serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 20px 70px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}
