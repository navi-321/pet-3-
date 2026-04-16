/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Teal System
        teal: {
          DEFAULT: '#0D9488',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        // Accent Coral System
        coral: {
          DEFAULT: '#F97316',
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        // Navy Dark System
        navy: {
          DEFAULT: '#0F172A',
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
        // Soft Mint Background
        mint: {
          DEFAULT: '#F0FDFA',
          dark: '#E0F2FE',
        },
        // Supporting colors
        sand: '#FDF8F6',
        stone: '#FAFAF9',
      },
      fontFamily: {
        // Clean, modern sans-serif system
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '0.88' }],
        '9xl':  ['8rem',  { lineHeight: '0.90' }],
      },
      borderRadius: {
        '4xl': '1.75rem',
        '5xl': '2.25rem',
      },
      boxShadow: {
        // Soft, clean shadows
        'soft-xs': '0 1px 3px rgba(15,23,42,0.04)',
        'soft-sm': '0 2px 8px rgba(15,23,42,0.06)',
        'soft-md': '0 4px 16px rgba(15,23,42,0.08)',
        'soft-lg': '0 8px 32px rgba(15,23,42,0.10)',
        'soft-xl': '0 16px 48px rgba(15,23,42,0.12)',
        // Glow effects
        'glow-teal': '0 0 24px rgba(13,148,136,0.25)',
        'glow-coral': '0 0 24px rgba(249,115,22,0.25)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
};