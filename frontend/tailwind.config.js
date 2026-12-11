/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0a0b12',
          900: '#12131a',
          850: '#171822',
          800: '#1c1d2a',
          750: '#23243a',
          700: '#2c2d44',
        },
        surface: {
          1: '#161724',
          2: '#1d1e2e',
          3: '#24253a',
        },
        violet: {
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        crimson: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        display: ['Red Hat Display', 'system-ui', 'sans-serif'],
        sans: ['Commissioner', 'system-ui', 'sans-serif'],
        mono: ['Reddit Mono', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'hairline': '0 0 0 1px rgba(255,255,255,0.06)',
        'violet-glow': '0 0 24px -6px rgba(139,92,246,0.45)',
        'card': '0 8px 30px -8px rgba(0,0,0,0.5)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}