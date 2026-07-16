/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f5f9',
          100: '#e9e9f2',
          200: '#cfcfe3',
          300: '#a9a9c8',
          400: '#7d7da8',
          500: '#5d5d8a',
          600: '#48486e',
          700: '#3a3a58',
          800: '#26263c',
          900: '#17172a',
          950: '#0d0d18',
        },
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#5b4fe8',
          600: '#4a3dd6',
          700: '#3d31b3',
          800: '#332a8f',
          900: '#2b2472',
        },
        coral: {
          50: '#fff1f0',
          100: '#ffe0dd',
          200: '#ffc6c0',
          300: '#ff9d92',
          400: '#ff6b59',
          500: '#fb4530',
          600: '#e82c17',
          700: '#c22012',
          800: '#a11e14',
          900: '#851e16',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,23,42,0.06), 0 8px 24px -8px rgba(23,23,42,0.12)',
      },
    },
  },
  plugins: [],
}
