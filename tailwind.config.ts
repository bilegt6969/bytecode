import type { Config } from 'tailwindcss'

// Bytecode Ultra design tokens. See docs/DESIGN_SYSTEM.md.
const path = (fill: string, deep: string, tint: string) => ({ DEFAULT: fill, deep, tint })

const config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' },
    extend: {
      colors: {
        paper: '#FBFAFF',
        ink: '#1B1530',
        graphite: '#5B5670',
        line: '#E6E2F0',
        night: { DEFAULT: '#160F2A', soft: '#221A3B', line: '#342A52', text: '#B9B2D6' },
        sun: path('#F2B705', '#8A6200', '#FEF6DA'),
        leaf: path('#1FA855', '#137A3D', '#E3F6EA'),
        violet: path('#8B5CF6', '#6D3FE0', '#EFE9FE'),
        coral: path('#F0453A', '#C62A20', '#FDE8E6'),
        magenta: path('#E6408F', '#B8236B', '#FCE7F1'),
        tangerine: path('#F97316', '#B54C05', '#FEEDE0'),
        sky: path('#0EA5E9', '#0369A1', '#E0F3FC'),
        teal: path('#14B8A6', '#0F766E', '#DDF6F2'),
      },
      fontFamily: {
        sans: ['var(--font-onest)', 'Segoe UI', 'Noto Sans', 'system-ui', 'sans-serif'],
        hand: ['var(--font-caveat)', 'cursive'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 9vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.05em', fontWeight: '600' }],
        display: ['clamp(2.75rem, 6.5vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.045em', fontWeight: '600' }],
        h1: ['clamp(2.25rem, 4.5vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.035em', fontWeight: '600' }],
        h2: ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '600' }],
        h3: ['clamp(1.3125rem, 2vw, 1.5rem)', { lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
      },
      borderRadius: { card: '14px', field: '10px', frame: '28px' },
      boxShadow: {
        lift: '0 1px 0 #E6E2F0, 0 8px 24px rgba(27, 21, 48, 0.08)',
        sticker: '2px 3px 0 #1B1530',
      },
      maxWidth: { prose: '42rem', page: '75rem' },
      keyframes: {
        draw: { to: { strokeDashoffset: '0' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      animation: {
        draw: 'draw 900ms cubic-bezier(0.2, 0.7, 0.2, 1) forwards',
        'fade-in': 'fade-in 500ms ease-out forwards',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
