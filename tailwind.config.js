/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0F17',
        surface: '#141B29',
        'surface-hover': '#1A2334',
        border: 'rgba(255, 255, 255, 0.08)',
        'border-strong': 'rgba(255, 255, 255, 0.14)',
        primary: '#F8FAFC',
        secondary: '#94A3B8',
        muted: '#64748B',
        accent: '#38BDF8',
        'accent-soft': 'rgba(56, 189, 248, 0.12)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 24px 60px -20px rgba(0, 0, 0, 0.65)',
        card: '0 10px 30px -15px rgba(0, 0, 0, 0.5)',
        glow: '0 0 0 1px rgba(56, 189, 248, 0.25), 0 12px 36px -18px rgba(56, 189, 248, 0.35)',
      },
    },
  },
  plugins: [],
};
