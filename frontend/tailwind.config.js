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
        primary:   '#4F46E5', // indigo-600
        primaryHover: '#4338CA',
        secondary: '#7C3AED', // violet-600
        accent:    '#06B6D4', // cyan-500
        success:   '#10B981',
        warning:   '#F59E0B',
        danger:    '#EF4444',
        darkbg:    '#0F172A', // slate-900
        darkcard:  '#1E293B', // slate-800
        darkborder:'#334155', // slate-700
        darktext:  '#F1F5F9', // slate-100
        darkmuted: '#94A3B8', // slate-400
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft':  '0 2px 15px -3px rgba(0,0,0,0.07), 0 10px 20px -2px rgba(0,0,0,0.04)',
        'card':  '0 1px 3px rgba(0,0,0,0.05), 0 4px 6px rgba(0,0,0,0.04)',
        'glow':  '0 0 20px rgba(79,70,229,0.25)',
      },
      borderRadius: {
        'xl':  '0.75rem',
        '2xl': '1rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
