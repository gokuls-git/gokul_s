import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        raised: 'var(--raised)',
        paper: 'var(--paper)',
        mute: 'var(--mute)',
        rule: 'var(--rule)',
        volt: 'var(--volt)',
      },
      fontFamily: {
        sans: ['Archivo Variable', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
