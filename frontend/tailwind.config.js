/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-pink': '#FFD1DC',
        'peach': '#FFDAB9',
        'cream': '#FFFDD0',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Disable preflight for WeChat Mini Program compatibility
  }
}
