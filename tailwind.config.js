/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'energy': '#22C55E',
        'motivation': '#3B82F6',
        'confidence': '#A855F7',
        'risk-low': '#22C55E',
        'risk-medio': '#EAB308',
        'risk-alto': '#EF4444',
      }
    },
  },
  plugins: [],
}
