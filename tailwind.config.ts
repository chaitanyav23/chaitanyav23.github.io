import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#070B14',
        surface: '#0B1222',
        card: '#0F182C',
        elevated: '#142038',
        line: '#1F2E4D',
        'line-bright': '#304773',
        ink: '#EEF2FA',
        muted: '#94A3B8',
        dim: '#64748B',
        cyan: {
          accent: '#22D3EE',
          soft: '#67E8F9',
          deep: '#0891B2',
        },
        indigo: {
          accent: '#818CF8',
          soft: '#A5B4FC',
          deep: '#4F46E5',
        },
        amber: {
          warn: '#FBBF24',
        },
        emerald: {
          ok: '#34D399',
        },
      },
      fontFamily: {
        display: ['"Newsreader Variable"', '"Newsreader"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 10px 35px -18px rgba(0, 0, 0, 0.75)',
        glow: '0 0 0 1px rgba(34, 211, 238, 0.22), 0 14px 40px -20px rgba(34, 211, 238, 0.25)',
      },
      backgroundImage: {
        'tech-grid':
          'linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
