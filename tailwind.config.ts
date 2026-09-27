import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050a12',
          900: '#081120',
          850: '#0b1626',
          800: '#0f1c30',
          700: '#16263f',
          600: '#1f3352',
          500: '#2b4568',
          400: '#3d5c85',
        },
        neon: {
          cyan: '#22d3ee',
          teal: '#2dd4bf',
          blue: '#60a5fa',
          violet: '#a78bfa',
          amber: '#fbbf24',
          rose: '#fb7185',
          green: '#4ade80',
        },
        imd: {
          green: '#3fb950',
          yellow: '#f2c744',
          orange: '#f08c2e',
          red: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(34,211,238,0.18)',
        'glow-lg': '0 0 60px rgba(34,211,238,0.25)',
        card: '0 10px 40px -12px rgba(0,0,0,0.65)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spin 4s linear infinite',
        'fade-up': 'fadeUp 0.5s ease-out both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
