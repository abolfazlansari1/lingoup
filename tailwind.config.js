/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        surface2: 'rgb(var(--surface-2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        brand: { DEFAULT: '#6D4AFF', dark: '#4A2BD6', soft: 'rgb(var(--brand-soft) / <alpha-value>)', glow: '#9B7BFF' },
        electric: { DEFAULT: '#2F7BFF', dark: '#1D5CD6', soft: 'rgb(var(--electric-soft) / <alpha-value>)' },
        sun: { DEFAULT: '#FF9838', dark: '#D96A00', soft: 'rgb(var(--sun-soft) / <alpha-value>)' },
        win: { DEFAULT: '#1FC77A', dark: '#128A52', soft: 'rgb(var(--win-soft) / <alpha-value>)' },
        coral: { DEFAULT: '#FF5C7A', dark: '#C93052', soft: 'rgb(var(--coral-soft) / <alpha-value>)' },
        berry: { DEFAULT: '#F25BC4', soft: 'rgb(var(--berry-soft) / <alpha-value>)' },
        aqua: { DEFAULT: '#18C8BC', soft: 'rgb(var(--aqua-soft) / <alpha-value>)' },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Inter Variable', 'system-ui', 'sans-serif'],
        latin: ['Inter Variable', 'Vazirmatn', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      boxShadow: {
        soft: '0 18px 45px -22px rgba(56, 32, 130, 0.35)',
        lift: '0 28px 60px -28px rgba(56, 32, 130, 0.45)',
        glow: '0 0 40px -8px rgba(109, 74, 255, 0.55)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        blob: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '33%': { transform: 'translate(18px,-22px) scale(1.08)' }, '66%': { transform: 'translate(-14px,12px) scale(0.95)' } },
        shimmer: { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
        pop: { '0%': { transform: 'scale(0.8)', opacity: '0' }, '70%': { transform: 'scale(1.06)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        wave: { '0%,100%': { transform: 'scaleY(0.35)' }, '50%': { transform: 'scaleY(1)' } },
        pingSlow: { '75%,100%': { transform: 'scale(1.9)', opacity: '0' } },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        blob: 'blob 12s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        pop: 'pop 0.35s ease-out both',
        wave: 'wave 0.9s ease-in-out infinite',
        pingSlow: 'pingSlow 1.8s cubic-bezier(0,0,0.2,1) infinite',
      },
    },
  },
  plugins: [],
}
