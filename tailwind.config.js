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
        void: '#080F1E',
        navy: '#080F1E',
        surface: '#101B2D',
        'surface-elevated': '#16233A',
        cyan: {
          DEFAULT: '#00D9FF',
          glow: 'rgba(0, 217, 255, 0.16)',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          soft: 'rgba(139, 92, 246, 0.14)',
        },
        electric: {
          DEFAULT: '#00D9FF',
          soft: 'rgba(0, 217, 255, 0.14)',
        },
        ink: '#F8FAFC',
        muted: '#94A3B8',
        success: '#10B981',
        // Legacy aliases kept for backwards compatibility
        alabaster: '#080F1E',
        hairline: 'rgba(248, 250, 252, 0.08)',
        obsidian: '#080F1E',
        charcoal: '#101B2D',
      },
      borderColor: {
        subtle: 'rgba(248, 250, 252, 0.08)',
        strong: 'rgba(248, 250, 252, 0.16)',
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
