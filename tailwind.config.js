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
          50: '#e6f7fa',
          100: '#cceff6',
          200: '#99dfed',
          300: '#66d0e3',
          400: '#33c0da',
          500: '#0891b2', // Primary teal
          600: '#0674a2',
          700: '#055785',
          800: '#033a69',
          900: '#021d34',
        },
        secondary: {
          50: '#f5f1fc',
          100: '#ebe4f9',
          200: '#d7c8f3',
          300: '#c3aded',
          400: '#af91e7',
          500: '#7e22ce', // Secondary purple
          600: '#651bb5',
          700: '#4c149b',
          800: '#330e82',
          900: '#190768',
        },
        accent: {
          50: '#fbedf3',
          100: '#f7dbe7',
          200: '#efb7cf',
          300: '#e793b7',
          400: '#df6f9f',
          500: '#db2777', // Accent pink
          600: '#b3205f',
          700: '#8c1947',
          800: '#651230',
          900: '#3d0b1c',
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