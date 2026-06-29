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
        salon: {
          blush: {
            50: '#FFF5F6',
            100: '#FFEBEF',
            200: '#FCDAE2',
            300: '#F9B7C7',
            400: '#F4829E',
            500: '#EC4899', // primary blush pink
            600: '#DB2777',
            700: '#BE185D',
          },
          cream: {
            50: '#FAF6F0',
            100: '#F5EBE0',
            200: '#E3D5CA',
            300: '#D5C3B2',
          },
          charcoal: {
            500: '#4A4B53',
            600: '#3A3B42',
            700: '#2E2F35',
            800: '#1F2026',
            900: '#121318',
            950: '#0A0A0D',
          },
          gold: {
            50: '#FFFDF5',
            100: '#FDF6E2',
            200: '#F9EBBF',
            300: '#F4DC95',
            400: '#EEC864',
            500: '#D4AF37', // metallic gold
            600: '#B89025',
            700: '#947219',
          },
          purple: {
            50: '#F5F3FF',
            100: '#EDE9FE',
            500: '#8B5CF6',
            900: '#2E1065',
            950: '#1E0B3C',
          }
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'pulse-subtle': 'pulseSubtle 2s infinite ease-in-out',
        'draw-check': 'drawCheck 0.5s ease-in-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.96)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
        drawCheck: {
          '0%': { strokeDashoffset: '48' },
          '100%': { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
