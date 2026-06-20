/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00f0ff',
        'neon-magenta': '#ff007a',
        'corporate-slate': '#0f172a',
      },
      fontFamily: {
        sans: ['Inter', 'Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'neon-glow': '0 0 15px rgba(0, 240, 255, 0.3)',
        'neon-glow-magenta': '0 0 15px rgba(255, 0, 122, 0.3)',
        'glass-shadow': '0 8px 32px 0 rgba(15, 23, 42, 0.04)',
      }
    },
  },
  plugins: [],
}
