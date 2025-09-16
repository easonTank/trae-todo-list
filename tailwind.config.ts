import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00FFFF', // Cyan for futuristic tech feel (dark theme)
          light: '#14B8A6', // Teal for light theme
        },
        secondary: {
          DEFAULT: '#8A2BE2', // Blue-violet for highlights (dark theme)
          light: '#7C3AED', // Purple for light theme
        },
        accent: {
          DEFAULT: '#FF00FF', // Magenta for accents (dark theme)
          light: '#DB2777', // Pink for light theme
        },
        dark: '#0F172A', // Dark blue-gray background
        darker: '#020617', // Even darker background
        light: '#E2E8F0', // Light text
        lightbg: '#F8FAFC', // Light background
        lighttext: '#1E293B', // Light theme text
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan': 'scan 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { textShadow: '0 0 5px #00FFFF, 0 0 10px #00FFFF' },
          '100%': { textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 30px #00FFFF' },
        },
        scan: {
          '0%': { backgroundPosition: '0 -100%' },
          '100%': { backgroundPosition: '0 200%' },
        },
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px)",
        'neon-border': "linear-gradient(90deg, #00FFFF, #8A2BE2, #FF00FF, #00FFFF)",
        'scanline': "linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.05) 51%)",
      },
      backgroundSize: {
        'grid-pattern': '30px 30px',
        'neon-border': '300% 300%',
        'scanline': '100% 4px',
      },
    },
  },
  plugins: [],
} satisfies Config