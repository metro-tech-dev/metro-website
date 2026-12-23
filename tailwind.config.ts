/**
 * File: tailwind.config.ts
 * Purpose: Configures Tailwind content scanning and design tokens.
 * Used by: Tailwind build.
 * Notes: Shared theme values belong here.
 */
import type { Config } from 'tailwindcss';

export default {
  content: ['index.html', 'src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1ac223',
          dark: '#128e19',
          light: '#15a81d',
          subtle: '#dcf7de',
          text: '#0e7a14',
        },
        secondary: { DEFAULT: '#03261e', dark: '#021c16', light: '#05382c' },
        accent: '#121212',
        background: { DEFAULT: '#ffffff', dark: '#121212', muted: '#f6f6f6' },
        surface: {
          DEFAULT: '#f6f6f6',
          elevated: '#ffffff',
          subtle: '#eeeeee',
          badge: '#e6e7e6',
          dark: '#161818',
          'dark-hover': '#1d2020',
        },
        foreground: '#121212',
        muted: '#6b7270',
        secondaryText: '#4b5250',
        inverse: '#ffffff',
        border: { DEFAULT: '#e4e6e5', strong: '#cdd2d0', dark: 'rgba(255,255,255,0.12)' },
        success: { DEFAULT: '#1ac223', bg: '#ecfdf0', text: '#117a17' },
        warning: { DEFAULT: '#d97706', bg: '#fffbeb' },
        danger: { DEFAULT: '#dc2626', bg: '#fef2f2' },
        disabled: { bg: '#e5e7eb', text: '#9ca3af' },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: [
          'Plus Jakarta Sans',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5' }],
        sm: ['0.875rem', { lineHeight: '1.65' }],
        base: ['1rem', { lineHeight: '1.65' }],
        lg: ['1.125rem', { lineHeight: '1.25' }],
        xl: ['1.25rem', { lineHeight: '1.25' }],
        '2xl': ['1.5rem', { lineHeight: '1.25' }],
        '3xl': ['2rem', { lineHeight: '1.12' }],
        '4xl': ['2.5rem', { lineHeight: '1.12' }],
        '5xl': ['3.25rem', { lineHeight: '1.12' }],
        hero: ['clamp(2.125rem, 4.4vw, 3.5rem)', { lineHeight: '1.12', letterSpacing: '-0.035em' }],
        section: ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        kpi: ['clamp(2.25rem, 3.8vw, 3.25rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
      },
      fontWeight: { regular: '400', medium: '500', semibold: '600', bold: '700' },
      letterSpacing: { tighter: '-0.035em', tight: '-0.025em', wide: '0.06em', wider: '0.1em' },
      spacing: {
        13: '3.25rem',
        18: '4.5rem',
        26: '6.5rem',
        30: '7.5rem',
        section: '4rem',
        'section-md': '5rem',
        'section-lg': '6rem',
        gutter: '1.25rem',
        'gutter-md': '2rem',
        'gutter-lg': '2.5rem',
      },
      maxWidth: { content: '1240px', standard: '1120px', wide: '1440px', narrow: '960px' },
      screens: {
        xs: '480px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
      borderRadius: {
        xs: '2px',
        sm: '4px',
        md: '6px',
        lg: '8px',
        button: '6px',
        card: '8px',
        input: '4px',
        full: '9999px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(18,18,18,0.05)',
        sm: '0 4px 12px rgba(18,18,18,0.06)',
        md: '0 10px 28px rgba(18,18,18,0.10)',
        lg: '0 20px 48px rgba(18,18,18,0.18)',
        nav: '0 8px 24px rgba(18,18,18,0.08)',
        dropdown: '0 12px 32px rgba(18,18,18,0.12)',
        modal: '0 24px 64px rgba(18,18,18,0.24)',
        floating: '0 12px 30px rgba(18,18,18,0.16)',
        focus: '0 0 0 3px rgba(26,194,35,0.35)',
      },
      transitionDuration: { fast: '150ms', normal: '250ms', slow: '420ms' },
      transitionTimingFunction: { standard: 'cubic-bezier(0.22,1,0.36,1)' },
      zIndex: { base: '1', sticky: '20', header: '40', drawer: '60', modal: '80', toast: '100' },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        enterUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 420ms cubic-bezier(0.22,1,0.36,1)',
        'enter-up': 'enterUp 420ms cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
