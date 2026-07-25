/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#1687A7',
        'primary-dark': '#123A56',
        'primary-deep': '#08283D',
        'primary-soft': '#E9F7FA',
        secondary: '#53C3C8',
        canvas: '#F5F8F8',
        surface: '#FFFFFF',
        'surface-muted': '#F0F5F6',
        ink: '#112F43',
        muted: '#657C88',
        line: '#DCE7E9',
        success: '#138467',
        'success-soft': '#E8F7F1',
        warning: '#B7791F',
        'warning-soft': '#FFF7E8',
        danger: '#B64050',
        'danger-soft': '#FDEEF0',
      },
      fontFamily: {
        alex: ['Alexandria_400Regular'],
        'alex-medium': ['Alexandria_500Medium'],
        'alex-semibold': ['Alexandria_600SemiBold'],
        'alex-bold': ['Alexandria_700Bold'],
      },
    },
  },
  plugins: [],
};
