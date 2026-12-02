/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./contexts/**/*.{js,ts,jsx,tsx}",
    "./constants/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./translations/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      fontSize: {
        xs: '0.75rem',     // 12px
        sm: '0.875rem',    // 14px
        base: '1rem',      // 16px
        lg: '1.125rem',    // 18px
        xl: '1.375rem',    // 22px
        '2xl': '1.75rem',  // 28px
        '3xl': '2.125rem', // 34px
        '4xl': '2.625rem', // 42px
        '5xl': '3.25rem',  // 52px
        '6xl': '4rem',     // 64px
      },
      colors: {
        'brand-blue': '#005A9C',
        'brand-blue-light': '#E0F2FE',
        'brand-teal': '#0D9488',
        'brand-cyan-light': '#BDE3E1',
        'brand-blue-pastel': '#D3DEF0',
        'stone-100': '#F5F5F4',
        'slate-900': '#0F172A',
      },
      scale: {
        '108': '1.08',
      },
      backdropBlur: {
        xs: '2px',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: '3xl',
            color: theme('colors.gray.600'),
            'h2': {
              fontSize: theme('fontSize.2xl'),
              fontWeight: '700',
              color: theme('colors.brand-blue'),
              marginTop: theme('spacing.12'),
              marginBottom: theme('spacing.6'),
            },
            'h3': {
              fontSize: theme('fontSize.xl'),
              fontWeight: '600',
              color: theme('colors.slate.800'),
              marginTop: theme('spacing.10'),
              marginBottom: theme('spacing.4'),
            },
            'ul': {
              listStyleType: 'disc',
              marginTop: theme('spacing.6'),
              marginBottom: theme('spacing.8'),
              paddingLeft: theme('spacing.8'),
            },
            'ol': {
              listStyleType: 'decimal',
              marginTop: theme('spacing.6'),
              marginBottom: theme('spacing.8'),
              paddingLeft: theme('spacing.8'),
            },
            'li': {
              marginTop: '0',
              marginBottom: theme('spacing.6'),
            },
            'li > p': {
              marginTop: '0',
              marginBottom: '0',
            },
            'li::marker': {
              color: theme('colors.brand-teal'),
            },
            'p': {
              fontSize: theme('fontSize.base'),
              lineHeight: '1.8',
              marginTop: theme('spacing.4'),
              marginBottom: theme('spacing.8'),
              textAlign: 'justify',
            },
            'a': {
              color: theme('colors.brand-teal'),
              fontWeight: '600',
              transition: 'color 0.2s ease-in-out',
              textDecoration: 'none',
              '&:hover': {
                color: theme('colors.brand-blue'),
                textDecoration: 'underline',
              }
            }
          },
        },
      }),
      animation: {
        'scroll': 'scroll 40s linear infinite',
        'scroll-reverse': 'scroll-reverse 40s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'scroll-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}