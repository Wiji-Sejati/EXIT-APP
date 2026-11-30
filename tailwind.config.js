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
          DEFAULT: '#081F3B',
          dark: '#051427',
          light: '#0E2F56',
        },
        ivory: {
          DEFAULT: '#F8F5EF',
          light: '#FCFAF7',
          dark: '#EDE8DE',
        },
        gold: {
          DEFAULT: '#D4A657',
          hover: '#C29445',
          light: '#F4E8D2',
        },
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#081F3B',
          muted: 'rgba(8, 31, 59, 0.65)',
        },
        border: {
          DEFAULT: 'rgba(8, 31, 59, 0.12)',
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
        card: '0 1px 3px rgba(8, 31, 59, 0.08)',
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
