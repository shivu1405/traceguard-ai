/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          charcoal: {
            DEFAULT: '#121212',
            light: '#1E1E1F',
            medium: '#2D2D30',
            border: '#262629',
          },
          espresso: {
            DEFAULT: '#1C1613',
            dark: '#120E0C',
          },
          cream: {
            DEFAULT: '#FDFBF7',
            dark: '#F5F1E6',
            muted: '#EAE5D9',
          },
          beige: {
            DEFAULT: '#E6DFD5',
            dark: '#CFC6B8',
          },
          walnut: {
            DEFAULT: '#4E3E33',
            light: '#6E594A',
          },
          amber: {
            DEFAULT: '#F59E0B',
            dark: '#D97706',
            soft: 'rgba(245, 158, 11, 0.1)',
          },
          terracotta: {
            DEFAULT: '#DC2626',
            light: '#EF4444',
            soft: 'rgba(239, 68, 68, 0.1)',
          },
          green: {
            DEFAULT: '#10B981',
            light: '#34D399',
            soft: 'rgba(16, 185, 129, 0.1)',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 8px 30px rgba(0, 0, 0, 0.3)',
        'premium-hover': '0 20px 40px rgba(0, 0, 0, 0.45)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-glow': '0 0 25px rgba(230, 223, 213, 0.03)',
        'red-glow': '0 0 25px rgba(220, 38, 38, 0.15)',
        'green-glow': '0 0 25px rgba(16, 185, 129, 0.15)',
      },
      backgroundImage: {
        'noise': "url('/noise.png')",
      }
    },
  },
  plugins: [],
}
