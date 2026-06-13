import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface:       'rgb(var(--surface) / <alpha-value>)',
        card:          'rgb(var(--card) / <alpha-value>)',
        'card-alt':    'rgb(var(--card-alt) / <alpha-value>)',
        brand:         'rgb(var(--brand) / <alpha-value>)',
        accent:        'rgb(var(--accent) / <alpha-value>)',
        'accent-muted':'rgb(var(--accent-muted) / <alpha-value>)',
        ink:           'rgb(var(--ink) / <alpha-value>)',
        muted:         'rgb(var(--muted) / <alpha-value>)',
        subtle:        'rgb(var(--subtle) / <alpha-value>)',
        line:          'rgb(var(--line) / <alpha-value>)',
        'line-strong': 'rgb(var(--line-strong) / <alpha-value>)',
        forest:        '#0D1F0E',
      },
      fontFamily: {
        sans:    ['var(--font-dm-sans)',     'system-ui', 'sans-serif'],
        display: ['var(--font-syne)',        'system-ui', 'sans-serif'],
        arabic:  ['var(--font-noto-arabic)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card:   '18px',
        button: '10px',
        input:  '10px',
        pill:   '9999px',
        img:    '14px',
      },
      boxShadow: {
        'card-sm': '0 1px 4px 0 rgba(30,58,31,0.05), 0 2px 8px 0 rgba(30,58,31,0.04)',
        'card':    '0 2px 12px 0 rgba(30,58,31,0.07), 0 6px 24px 0 rgba(30,58,31,0.05)',
        'card-lg': '0 8px 32px 0 rgba(30,58,31,0.10), 0 16px 48px 0 rgba(30,58,31,0.07)',
      },
      scale: { '102': '1.02', '105': '1.05', '108': '1.08' },
      animation: {
        'fade-in':   'fadeIn 0.6s ease-out forwards',
        'slide-up':  'slideUp 0.6s ease-out forwards',
        'slide-down':'slideDown 0.3s ease-out forwards',
        'wave-slow': 'waveScroll 10s linear infinite',
        'wave-fast': 'waveScroll 7s linear infinite reverse',
        'float':     'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp:   { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        waveScroll:{ '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        float:     { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-16px)' } },
      },
    },
  },
  plugins: [forms],
}

export default config
