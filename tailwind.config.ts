/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Instrument Serif'", 'serif'],
        body:    ["'Barlow'", 'sans-serif'],
      },
      colors: {
        brand: {
          teal:       '#0D9488',
          'teal-dark':  '#0F766E',
          'teal-light': '#14B8A6',
          gold:         '#D4A853',
          'gold-light': '#E4C47A',
        },
        surface: {
          DEFAULT: 'rgba(255,255,255,0.03)',
          hover:   'rgba(255,255,255,0.06)',
          border:  'rgba(255,255,255,0.08)',
        },
      },
      lineHeight: {
        relaxed:  '1.75',
        loose:    '1.85',
        tight:    '0.9',
        tighter:  '0.88',
      },
      transitionDuration: {
        350: '350ms',
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'apple':    'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          '0%':   { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-left': {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%':   { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'page-in': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'marquee': {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.5' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'skeleton-wave': {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(13,148,136,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(13,148,136,0.6), 0 0 80px rgba(13,148,136,0.15)' },
        },
      },
      animation: {
        'fade-up':       'fade-up 0.7s cubic-bezier(0.4,0,0.2,1) forwards',
        'fade-down':     'fade-down 0.7s cubic-bezier(0.4,0,0.2,1) forwards',
        'fade-in':       'fade-in 0.6s ease-out forwards',
        'scale-in':      'scale-in 0.4s cubic-bezier(0.4,0,0.2,1) forwards',
        'slide-in-left': 'slide-in-left 0.7s cubic-bezier(0.4,0,0.2,1) forwards',
        'slide-in-right':'slide-in-right 0.7s cubic-bezier(0.4,0,0.2,1) forwards',
        'page-in':       'page-in 0.6s cubic-bezier(0.4,0,0.2,1) forwards',
        'marquee':       'marquee 40s linear infinite',
        'pulse-subtle':  'pulse-subtle 3s ease-in-out infinite',
        'float':         'float 4s ease-in-out infinite',
        'skeleton':      'skeleton-wave 1.6s ease-in-out infinite',
        'glow-pulse':    'glow-pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
