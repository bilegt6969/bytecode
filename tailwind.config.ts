import type { Config } from 'tailwindcss'

// Bytecode design tokens: black canvas, white type, one colour per learning path.
// `fill` is the brand colour, `soft` is its readable tint on black, `wash` a quiet background.
const path = (fill: string, soft: string, rgb: string) => ({ DEFAULT: fill, soft, wash: `rgba(${rgb}, 0.12)` })

const config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' },
    extend: {
      colors: {
        canvas: '#000000',
        surface: '#0B0B0D',
        raised: '#141417',
        hairline: '#1E1E23',
        edge: '#2C2C33',
        fg: '#F5F5F7',
        muted: '#9A9CA8',
        faint: '#6B6D78',
        sun: path('#F5B800', '#FFD54F', '245, 184, 0'),
        leaf: path('#22C55E', '#4ADE80', '34, 197, 94'),
        violet: path('#8B5CF6', '#B79BFF', '139, 92, 246'),
        coral: path('#F0453A', '#FF8A80', '240, 69, 58'),
        magenta: path('#E6408F', '#F48FC0', '230, 64, 143'),
        tangerine: path('#F97316', '#FDA05E', '249, 115, 22'),
        sky: path('#0EA5E9', '#5CC8F5', '14, 165, 233'),
        teal: path('#14B8A6', '#4FD8C8', '20, 184, 166'),
      },
      fontFamily: {
        sans: ['var(--font-onest)', 'Segoe UI', 'Noto Sans', 'system-ui', 'sans-serif'],
        hand: ['var(--font-caveat)', 'cursive'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // Tracking tightens as size grows; leading tightens too.
        hero: ['clamp(2.75rem, 7.2vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.05em', fontWeight: '600' }],
        display: ['clamp(2.375rem, 5.6vw, 4.5rem)', { lineHeight: '1.06', letterSpacing: '-0.045em', fontWeight: '600' }],
        title: ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.035em', fontWeight: '600' }],
        h2: ['clamp(1.5rem, 2.4vw, 1.875rem)', { lineHeight: '1.2', letterSpacing: '-0.025em', fontWeight: '600' }],
        h3: ['1.1875rem', { lineHeight: '1.35', letterSpacing: '-0.015em', fontWeight: '600' }],
        lead: ['clamp(1.0625rem, 1.6vw, 1.25rem)', { lineHeight: '1.55', letterSpacing: '-0.01em', fontWeight: '500' }],
        body: ['1.0625rem', { lineHeight: '1.75' }],
        small: ['0.875rem', { lineHeight: '1.5', letterSpacing: '-0.005em' }],
      },
      borderRadius: { card: '14px', field: '10px', panel: '20px' },
      maxWidth: { prose: '44rem', page: '76rem' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      keyframes: {
        draw: { to: { strokeDashoffset: '0' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
        flash: { from: { backgroundColor: 'rgba(245, 184, 0, 0.16)' }, to: { backgroundColor: 'transparent' } },
      },
      animation: {
        draw: 'draw 900ms cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'fade-in': 'fade-in 400ms cubic-bezier(0.23, 1, 0.32, 1) forwards',
        rise: 'rise 600ms cubic-bezier(0.23, 1, 0.32, 1) both',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
