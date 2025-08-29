/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme colors
        dark: {
          bg: '#0a0a0a',
          surface: '#1a1a1a',
          glass: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)',
          text: {
            primary: '#ffffff',
            secondary: '#a1a1aa',
            tertiary: '#71717a'
          }
        },
        // Light theme colors - metallic/professional
        light: {
          bg: '#f8fafc',
          surface: '#ffffff',
          glass: 'rgba(0, 0, 0, 0.03)',
          border: 'rgba(0, 0, 0, 0.08)',
          text: {
            primary: '#1e293b',
            secondary: '#475569',
            tertiary: '#64748b'
          }
        },
        // Accent colors
        primary: '#3b82f6',
        accent: '#8b5cf6',
        metallic: {
          silver: '#c0c0c0',
          platinum: '#e5e4e2',
          steel: '#71797e',
          chrome: '#a8a8a8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fadeInUp': 'fadeInUp 0.8s ease-out forwards',
        'fadeIn': 'fadeIn 0.5s ease-out forwards',
        'parallax': 'parallax 20s linear infinite',
        'metallic-shine': 'metallic-shine 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' }
        },
        parallax: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        'metallic-shine': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' }
        }
      }
    },
  },
  plugins: [],
};