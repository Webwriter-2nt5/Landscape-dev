/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2D3B2E',
        background: '#F7F5EF',
        surface: '#FFFFFF',
        accent: '#C9A227',
        secondary: '#6B7A5E',
        success: '#8B9E6F',
      },
      fontFamily: {
        heading: 'var(--font-poppins)',
        body: 'var(--font-inter)',
      },
      letterSpacing: {
        heading: '0.02em',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 12px 32px rgba(0, 0, 0, 0.12)',
        navbar: '0 4px 20px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
