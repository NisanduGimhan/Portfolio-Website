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
        primary: {
          50: '#e6f5fa',
          100: '#ccebf5',
          200: '#99d7eb',
          300: '#66c3e1',
          400: '#33afd7',
          500: '#0099cd', // Custom Blue #0099cd
          600: '#007ea9',
          700: '#006385',
          800: '#004861',
          900: '#002d3d',
        },
        secondary: {
          50: '#f1f2f3',
          100: '#e3e5e6',
          200: '#c7cbce',
          300: '#acb1b5',
          400: '#91979c',
          500: '#767e83', // Custom Gray #767e83
          600: '#5e6569',
          700: '#474c4f',
          800: '#2f3335',
          900: '#181a1b',
        },
        accent: {
          50: '#f0f7ec',
          100: '#e1efd9',
          200: '#c3dfb3',
          300: '#a5cf8d',
          400: '#87bf67',
          500: '#6cb33e', // Custom Green #6cb33e
          600: '#568f32',
          700: '#416b25',
          800: '#2b4819',
          900: '#16240c',
        },
        success: {
          500: '#10b981', // Success green
        },
        warning: {
          500: '#f59e0b', // Warning yellow
        },
        error: {
          500: '#ef4444', // Error red
        },
        dark: {
          100: '#d5d5d5',
          200: '#ababab',
          300: '#808080',
          400: '#565656',
          500: '#2c2c2c',
          600: '#232323',
          700: '#1a1a1a',
          800: '#121212',
          900: '#090909',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'gradient': 'gradient 15s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      spacing: {
        '128': '32rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}