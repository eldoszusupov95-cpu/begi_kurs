import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ['var(--font-bebas)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        serif: ['var(--font-serif)', 'serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C97A',
          dim: 'rgba(201,168,76,0.15)',
        },
        cinema: {
          dark: '#050608',
          d2: '#09090E',
          d3: '#0F1018',
          d4: '#161720',
          d5: '#1D1E28',
        },
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        kzoom: {
          '0%': { transform: 'scale(1.07)' },
          '100%': { transform: 'scale(1.14)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        ticker: 'ticker 32s linear infinite',
        kzoom: 'kzoom 20s ease-in-out infinite alternate',
        fadeIn: 'fadeIn 0.5s ease forwards',
        slideUp: 'slideUp 0.4s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
      },
    },
  },
  plugins: [],
}
export default config
