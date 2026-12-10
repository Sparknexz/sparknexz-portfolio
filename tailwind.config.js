/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
        display: ['var(--font-display)', 'Space Grotesk', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#030712',
        navy: '#081525',
        surface: '#101F30',
        cyan: {
          DEFAULT: '#00E5FF',
          glow: 'rgba(0, 229, 255, 0.16)',
        },
        electric: {
          DEFAULT: '#0099FF',
          soft: 'rgba(0, 153, 255, 0.14)',
        },
        ink: '#F8FAFC',
        muted: '#94A3B8',
        success: '#10B981',
        // Legacy aliases kept for backwards compatibility on subpages during transition
        alabaster: '#081525',
        hairline: 'rgba(255, 255, 255, 0.08)',
        obsidian: '#030712',
        charcoal: '#101F30',
        cobalt: {
          DEFAULT: '#0099FF',
          dark: '#007ACC',
          soft: 'rgba(0, 153, 255, 0.14)',
        },
        azure: {
          DEFAULT: '#00E5FF',
          light: '#00E5FF',
          soft: 'rgba(0, 229, 255, 0.12)',
        },
        sage: {
          DEFAULT: '#10B981',
          soft: 'rgba(16, 185, 129, 0.14)',
        },
      },
      borderColor: {
        subtle: 'rgba(255, 255, 255, 0.08)',
        strong: 'rgba(255, 255, 255, 0.16)',
      },
      animation: {
        'fade-up': 'fadeUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee-slow': 'marqueeSlow 34s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        marqueeSlow: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};
