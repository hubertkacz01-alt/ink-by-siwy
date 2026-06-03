import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          bg: '#07070e',
          surface: '#0d0d1a',
          float: '#151528',
          panel: '#1c1c35',
          orange: '#ff6a00',
          'orange-dim': '#cc5500',
          gold: '#ffb800',
          blue: '#00c8ff',
          'blue-dim': '#007ea3',
          text: '#e8e8f4',
          muted: '#7878a0',
          line: '#252540',
          manga: '#f0ebe0',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        title: ['Oswald', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
      },
      animation: {
        'aura-pulse': 'aura-pulse 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out forwards',
        'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        'aura-pulse': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { 'box-shadow': '0 0 20px rgba(255,106,0,0.4), 0 0 40px rgba(255,106,0,0.1)' },
          '50%': { 'box-shadow': '0 0 50px rgba(255,106,0,0.9), 0 0 100px rgba(255,106,0,0.3)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'glow-orange': '0 0 30px rgba(255,106,0,0.45), 0 0 70px rgba(255,106,0,0.15)',
        'glow-orange-lg': '0 0 60px rgba(255,106,0,0.7), 0 0 120px rgba(255,106,0,0.25)',
        'glow-blue': '0 0 30px rgba(0,200,255,0.45), 0 0 70px rgba(0,200,255,0.15)',
        'manga': 'inset 0 0 0 2px rgba(255,106,0,0.2), 0 0 40px rgba(255,106,0,0.1)',
        'card': '0 4px 40px rgba(0,0,0,0.6)',
        'card-hover': '0 8px 60px rgba(0,0,0,0.8), 0 0 40px rgba(255,106,0,0.15)',
      },
      letterSpacing: {
        'ultra': '0.2em',
      },
    },
  },
  plugins: [],
} satisfies Config
