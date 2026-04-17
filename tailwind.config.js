/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#050505',
          800: '#0a0a0a',
          700: '#111111',
          600: '#171717',
          500: '#1d1d1d',
        },
        bone: {
          50: '#f6f3ec',
          100: '#ece7db',
          200: '#d9d2c1',
          400: '#958d7d',
        },
        gold: {
          50: '#f5e9c8',
          100: '#e6cf94',
          300: '#d4b574',
          500: '#c8a96a',
          700: '#9e8350',
          900: '#5a4a2b',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        jp: ['"Shippori Mincho B1"', '"Noto Serif JP"', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
        mega: '0.6em',
      },
      animation: {
        'grain': 'grain 8s steps(10) infinite',
        'scroll-hint': 'scrollHint 2.4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        grain: {
          '0%,100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-5%,-10%)' },
          '30%': { transform: 'translate(3%,-15%)' },
          '50%': { transform: 'translate(12%,9%)' },
          '70%': { transform: 'translate(9%,4%)' },
          '90%': { transform: 'translate(-1%,7%)' },
        },
        scrollHint: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'translateY(18px)', opacity: '0' },
        },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(200,169,106,0.35)' },
          '50%': { boxShadow: '0 0 40px 4px rgba(200,169,106,0.45)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
