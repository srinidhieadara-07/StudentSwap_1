import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#a43c12',
          container: '#ff7f50',
          fixed: '#ffdbcf',
          'fixed-dim': '#ffb59c',
          'on-container': '#6c2000',
        },
        secondary: {
          DEFAULT: '#a13080',
          container: '#fe7fd2',
          fixed: '#ffd8ec',
          'fixed-dim': '#ffaede',
          'on-container': '#79055f',
        },
        tertiary: {
          DEFAULT: '#705d00',
          container: '#c0a200',
          fixed: '#ffe16d',
          'fixed-dim': '#e9c400',
          'on-container': '#453900',
        },
        surface: {
          DEFAULT: '#fff8f6',
          bright: '#fff8f6',
          dim: '#ebd6cf',
          tint: '#a43c12',
          variant: '#f4ded7',
          container: '#ffe9e3',
          'container-low': '#fff1ec',
          'container-high': '#fae4dd',
          'container-highest': '#f4ded7',
          'container-lowest': '#ffffff',
        },
        'on-primary': '#ffffff',
        'on-secondary': '#ffffff',
        'on-tertiary': '#ffffff',
        'on-surface': '#241915',
        'on-surface-variant': '#57423b',
        'on-background': '#241915',
        outline: '#8b7169',
        'outline-variant': '#dec0b6',
        background: '#fff8f6',
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
          'on-container': '#93000a',
        },
      },
      fontFamily: {
        display: ['var(--font-anton)', 'Anton', 'sans-serif'],
        headline: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
        body: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '1rem',
        lg: '2rem',
        xl: '3rem',
        full: '9999px',
      },
      spacing: {
        'margin-desktop': '40px',
        'margin-mobile': '16px',
        'container-max': '1280px',
        gutter: '24px',
        unit: '8px',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'bounce-subtle': 'bounceSubtle 2s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(-3%)' },
          '50%': { transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
