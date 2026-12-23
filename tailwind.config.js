/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Neutral starter colours, named by job, so a client's palette replaces
      // the values and no component changes. Text needs 4.5:1; axe checks it.
      colors: {
        ground: '#FAFAF9', // main background
        band: '#EFEFED', // alternate background
        card: '#FFFFFF', // cards, navbar, text on accent
        accent: '#334155', // buttons, links, headings
        ink: { DEFAULT: '#1C1F23', soft: '#4B5159' },
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { soft: '1rem' },
      boxShadow: { soft: '0 1px 3px rgba(28, 31, 35, 0.08), 0 8px 24px -12px rgba(28, 31, 35, 0.18)' },
    },
  },
  plugins: [],
}
