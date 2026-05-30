/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#050505',
          secondary: '#0A0A12',
        },
        surface: {
          card: '#111118',
          hover: '#1A1A25',
        },
        accent: {
          primary: '#C5A23E',
          secondary: '#7B2FBE',
        },
        status: {
          profit: '#00FF9F',
          loss: '#FF0A3E',
        },
        text: {
          primary: '#E8E6E3',
          secondary: '#6B6B7B',
          muted: '#3A3A4A',
        },
        border: {
          subtle: '#1F1F2E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
