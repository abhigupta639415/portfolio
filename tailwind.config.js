import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // These follow the light/dark theme (values in src/index.css)
        ground: 'var(--ground)',
        raised: 'var(--raised)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        // These never change: one colour per layer of the stack
        petrol: '#06282B',
        marigold: '#FFB72B', // interface
        pink: '#FF6F9F', // server
        lilac: '#B9A8FF', // AI
        mint: '#62E3BF', // data
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif'],
        display: ['"Anybody Variable"', '"Hanken Grotesk Variable"', 'sans-serif'],
      },
    },
  },
  plugins: [
    // Project sheets only pin and stack when the window has room for a whole sheet
    plugin(({ addVariant }) =>
      addVariant('sheets', '@media (min-width: 1024px) and (min-height: 700px)')
    ),
  ],
};
