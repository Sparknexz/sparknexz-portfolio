/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['var(--font-display)', 'Syne', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        alabaster: '#FAF9F6',
        hairline: '#ECEAE4',
        obsidian: '#111215',
        charcoal: '#1A1C21',
        cobalt: {
          DEFAULT: '#1D4ED8',
          dark: '#1E40AF',
          soft: '#EFF6FF',
        },
        azure: {
          DEFAULT: '#0284C7',
          light: '#38BDF8',
          soft: '#F0F9FF',
        },
        sage: {
          DEFAULT: '#059669',
          soft: '#ECFDF5',
        }
      },
      animation: {
        'fade-up': 'fadeUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        }
      }
    }
  },
  plugins: [],
}
