/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101B2B',
          deep: '#0A121E',
          light: '#1A2B42',
        },
        brand: {
          DEFAULT: '#FF783D',
          hover: '#E8652B',
          soft: '#FFF1EB',
        },
        surface: {
          light: '#F4F5F7',
          dark: '#142033',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(16, 27, 43, 0.06)',
        elevated: '0 20px 50px rgba(16, 27, 43, 0.14)',
        glow: '0 10px 30px rgba(255, 120, 61, 0.28)',
      },
    },
  },
  plugins: [],
};
