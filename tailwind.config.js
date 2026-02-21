/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          900: '#0d0d0d',
          800: '#141414',
          700: '#1a1a1a',
          600: '#222222',
          500: '#2a2a2a',
          400: '#333333',
        },
        steel: {
          900: '#1c2128',
          800: '#242d38',
          700: '#2d3748',
          600: '#3d4f65',
          500: '#4a5568',
          400: '#6b7280',
          300: '#9ca3af',
          200: '#d1d5db',
          100: '#f3f4f6',
        },
        orange: {
          500: '#f97316',
          600: '#ea6c10',
          400: '#fb923c',
          300: '#fdba74',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Barlow Condensed', 'Impact', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'metal-gradient': 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)',
        'orange-gradient': 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        'hero-gradient': 'linear-gradient(to bottom, rgba(13,13,13,0.6) 0%, rgba(13,13,13,0.85) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'orange-glow': '0 0 20px rgba(249, 115, 22, 0.4)',
        'orange-glow-sm': '0 0 10px rgba(249, 115, 22, 0.3)',
        'metal': '0 4px 20px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}

