/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'rgb(var(--exit-navy-rgb) / <alpha-value>)',
          dark: 'rgb(var(--exit-navy-dark-rgb) / <alpha-value>)',
          light: 'rgb(var(--exit-navy-light-rgb) / <alpha-value>)',
        },
        ivory: {
          DEFAULT: 'rgb(var(--exit-ivory-rgb) / <alpha-value>)',
          light: '#FCFAF7',
          dark: '#EDE8DE',
        },
        gold: {
          DEFAULT: 'rgb(var(--exit-gold-rgb) / <alpha-value>)',
          hover: 'rgb(var(--exit-gold-hover-rgb) / <alpha-value>)',
          active: 'rgb(var(--exit-gold-active-rgb) / <alpha-value>)',
          light: 'rgb(var(--exit-gold-light-rgb) / <alpha-value>)',
        },
        beige: 'rgb(var(--exit-beige-rgb) / <alpha-value>)',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: 'rgb(var(--exit-navy-rgb) / <alpha-value>)',
          muted: 'color-mix(in srgb, var(--exit-ink-muted) calc(<alpha-value> * 100%), transparent)',
        },
        border: {
          DEFAULT: 'color-mix(in srgb, var(--exit-border) calc(<alpha-value> * 100%), transparent)',
        },
        status: {
          success: '#2E8B57',
          'success-bg': 'rgba(46, 139, 87, 0.12)',
          pending: '#D99028',
          'pending-bg': 'rgba(217, 144, 40, 0.12)',
          error: '#C94C4C',
          'error-bg': 'rgba(201, 76, 76, 0.12)',
          info: '#2C8C83',
          'info-bg': 'rgba(44, 140, 131, 0.12)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': ['36px', { lineHeight: '44px', fontWeight: '700' }],
        'h2': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'sub': ['18px', { lineHeight: '24px', fontWeight: '600' }],
        'body': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
      borderRadius: {
        md: '12px',
        lg: '16px',
      },
      spacing: {
        base: '8px',
      },
      boxShadow: {
        card: 'var(--exit-shadow-card)',
      },
      width: {
        sidebar: '240px',
      },
      height: {
        topbar: '64px',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
