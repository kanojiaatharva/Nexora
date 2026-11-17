/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#141218',
        surface: {
          DEFAULT: '#1B1820',
          elevated: '#302936',
          plum: '#251F2A',
        },
        champagne: {
          DEFAULT: '#C6A36A',
          hover: '#D8B982',
          light: '#E5D0AD',
          subtle: 'rgba(198, 163, 106, 0.15)',
        },
        ivory: {
          DEFAULT: '#F3EEE7',
          muted: '#B8B0AA',
          faint: '#7A736E',
        },
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.06)',
          light: 'rgba(255, 255, 255, 0.09)',
          dark: 'rgba(20, 18, 24, 0.7)',
          border: 'rgba(255, 255, 255, 0.12)',
          'border-gold': 'rgba(198, 163, 106, 0.3)',
        },
        status: {
          success: '#3FAF82',
          error: '#D96B70',
          warning: '#D8A65D',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '20px',
        button: '12px',
      },
      backdropBlur: {
        xs: '4px',
        glass: '10px',
        heavy: '24px',
      },
      boxShadow: {
        'glass-sm': '0 4px 16px rgba(0, 0, 0, 0.25)',
        'glass-md': '0 8px 32px rgba(0, 0, 0, 0.35)',
        'glass-lg': '0 20px 50px rgba(0, 0, 0, 0.5)',
        'gold-glow': '0 0 25px rgba(198, 163, 106, 0.25)',
        'gold-glow-lg': '0 0 45px rgba(198, 163, 106, 0.35)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.65', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
