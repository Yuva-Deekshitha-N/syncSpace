/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F172A', // Slate 900 / Midnight Navy
        surface: '#1E293B',    // Slate 800
        primary: '#A78BFA',    // Violet 400 (Pastel Purple)
        secondary: '#F472B6',  // Pink 400 (Pastel Pink)
        accent: '#38BDF8',     // Sky 400 (Pastel Blue)
        success: '#34D399',    // Emerald 400
        warning: '#FBBF24',    // Amber 400
        error: '#F87171',      // Red 400
        muted: '#94A3B8',      // Slate 400
      },
      fontFamily: {
        sans: ['"Outfit"', '"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
