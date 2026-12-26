/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f3f7f4',
          100: '#e2ece4',
          200: '#c5d9ca',
          300: '#9cbea5',
          400: '#6f9d7c',
          500: '#4e7f5d',
          600: '#3b6548',
          700: '#30513b',
          800: '#274030',
          900: '#1f3327',
          950: '#111e16',
        },
        cream: {
          50: '#fdfcf9',
          100: '#faf6ee',
          200: '#f3ead9',
          300: '#e8d8bc',
          400: '#d8be95',
          500: '#c6a271',
        },
        earth: {
          50: '#f8f5f1',
          100: '#eee6dc',
          200: '#dccbb8',
          300: '#c5aa8d',
          400: '#ae8966',
          500: '#956f4d',
          600: '#7b583d',
          700: '#634532',
          800: '#51392b',
          900: '#443026',
          950: '#261a14',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -10px rgba(31, 51, 39, 0.10)',
        card: '0 4px 20px -6px rgba(31, 51, 39, 0.08)',
        elevated: '0 16px 40px -12px rgba(31, 51, 39, 0.16)',
      },
    },
  },
  plugins: [],
};
