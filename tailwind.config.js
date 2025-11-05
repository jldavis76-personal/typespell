/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#3B82F6',
        surface: '#F5F5F5',
        border: '#E5E5E5',
        'text-primary': '#171717',
        'text-secondary': '#737373',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      spacing: {
        // 8px grid system - enforce multiples of 8
        // Note: Tailwind's default spacing already follows this pattern
        // Custom values if needed
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.12)',
        'card-hover': '0 2px 4px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'button': '8px',
        'card': '12px',
        'input': '8px',
      },
    },
  },
  plugins: [],
}
