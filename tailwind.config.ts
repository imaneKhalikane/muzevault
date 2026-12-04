import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F5EFE3',
        card: '#EDE7D6',
        'card-hover': '#E5DEC9',
        accent: '#B58563',
        blush: '#B58563',
        gold: '#B58563',
        primary: '#0E1A14',
        muted: '#4A5E55',
        border: '#D4C9B0',
        forest: '#1A3A2E',
        terracotta: '#B58563',
        cream: '#F5EFE3',
        ink: '#0E1A14',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        handwriting: ['Caveat', 'cursive'],
      },
      backgroundImage: {
        'gradient-cta': 'linear-gradient(to right, #1A3A2E, #B58563)',
      },
      borderRadius: {
        cta: '30px',
      },
    },
  },
  plugins: [],
}
export default config
