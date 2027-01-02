/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        muted: '#475569',
        line: 'rgba(15, 23, 42, 0.1)',
        rose: '#f472b6',
        sky: '#38bdf8',
        cream: '#fcf2f6',
        night: '#15161c',
        fog: '#e8eaef',
        magenta: { DEFAULT: '#f2308b', deep: '#b3125f' }
      },
      keyframes: { fade: { from: { opacity: '0' }, to: { opacity: '1' } } },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Gothic A1"', '"Apple SD Gothic Neo"', '"Malgun Gothic"', 'sans-serif']
      }
    }
  },
  plugins: []
}
