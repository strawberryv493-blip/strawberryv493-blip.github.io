/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F5F5F7',
        paper: '#FFFFFF',
        ink: '#1D1D1F',
        muted: '#86868B',
        accent: '#0071E3',
        night: '#101014',
        hairline: 'rgba(29, 29, 31, 0.10)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        site: '1440px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      opacity: {
        6: '0.06',
        7: '0.07',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        18: '0.18',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85',
      },
      boxShadow: {
        soft: '0 24px 70px -30px rgba(15, 15, 20, 0.25)',
        card: '0 2px 5px rgba(15, 15, 20, 0.03), 0 24px 60px -32px rgba(15, 15, 20, 0.24)',
        lift: '0 30px 80px -35px rgba(15, 15, 20, 0.38)',
      },
    },
  },
  plugins: [],
}
