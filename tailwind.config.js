/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        paper: 'hsl(var(--paper))',
        surface: 'hsl(var(--surface))',
        linen: 'hsl(var(--linen))',
        ink: {
          DEFAULT: 'hsl(var(--ink))',
          muted: 'hsl(var(--ink-muted))',
          subtle: 'hsl(var(--ink-subtle))',
        },
        rule: 'hsl(var(--rule))',
        bookmark: {
          DEFAULT: 'hsl(var(--bookmark))',
          foreground: 'hsl(var(--bookmark-foreground))',
        },
        library: {
          DEFAULT: 'hsl(var(--library))',
          foreground: 'hsl(var(--library-foreground))',
        },
        crimson: {
          DEFAULT: 'hsl(var(--crimson))',
          foreground: 'hsl(var(--crimson-foreground))',
        },
        // Semantic aliases kept clean for utility consistency
        border: 'hsl(var(--rule))',
        input: 'hsl(var(--rule))',
        ring: 'hsl(var(--bookmark))',
        background: 'hsl(var(--paper))',
        foreground: 'hsl(var(--ink))',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      keyframes: {
        'sheet-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'sheet-in': 'sheet-in 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-in': 'fade-in 0.18s ease-out',
      },
    },
  },
  plugins: [],
}
