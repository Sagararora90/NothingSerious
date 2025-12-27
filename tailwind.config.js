export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'neal-white': '#ffffff',
        'neal-gray': '#f5f5f7',
        'neal-text': '#1d1d1f',
        // New Vibrant Palette
        'fun-blue': '#4facfe',
        'fun-cyan': '#00f2fe',
        'fun-purple': '#a18cd1',
        'fun-pink': '#fbc2eb',
        'fun-orange': '#ff9a9e',
        'fun-yellow': '#fecfef',
        'fun-green': '#84fab0',
        'fun-mint': '#8fd3f4',
      },
      keyframes: {
        'bounce-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        }
      },
      animation: {
        'bounce-in': 'bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
      }
    },
  },
  plugins: [],
}
