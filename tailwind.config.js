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
          50: '#ffffff',
          100: '#f4f4f5',
          200: '#d4d4d8',
          400: '#71717a',
        },
        gold: {
          50: '#fde7f1',
          100: '#f9c8df',
          300: '#e94aa2',
          500: '#c51083',
          700: '#8f0a5c',
          900: '#4d0432',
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
          '0%,100%': { boxShadow: '0 0 0 0 rgba(197,16,131,0.35)' },
          '50%': { boxShadow: '0 0 40px 4px rgba(197,16,131,0.55)' },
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
