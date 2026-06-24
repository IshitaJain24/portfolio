/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#030712', // deep dark rich black (gray-950/zinc-950 vibe)
        darkCard: 'rgba(17, 24, 39, 0.7)', // translucent gray-900 for glassmorphism
        accent: {
          purple: '#a855f7', // vibrant purple
          purpleGlow: 'rgba(168, 85, 247, 0.15)',
          emerald: '#10b981', // emerald
          emeraldGlow: 'rgba(16, 185, 129, 0.15)',
          rose: '#f43f5e', // rose
          roseGlow: 'rgba(244, 63, 94, 0.15)',
          cyan: '#06b6d4', // cyan
          cyanGlow: 'rgba(6, 182, 212, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
