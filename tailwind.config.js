/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dark-bg': '#111111',
        'dark-text': '#F0F0F0',
        'light-bg': '#F5F5F7',
        'light-text': '#1D1D1F',
        'accent-purple': '#8B5CF6',
        'accent-blue': '#3B82F6',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
