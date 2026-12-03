/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6E9',
        sun: '#F6C945',
        leaf: '#1F6B34',
        deep: '#0F4A2A',
        chilli: '#D6312B',
        ink: '#2B2A25',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        'card-sm': '20px',
        'card-lg': '28px',
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(43, 42, 37, 0.10)',
        sun: '0 20px 60px -15px rgba(246, 201, 69, 0.35)',
        leaf: '0 16px 40px -12px rgba(15, 74, 42, 0.22)',
        pill: '0 8px 32px -4px rgba(43, 42, 37, 0.12)',
      },
    },
  },
  plugins: [],
};
