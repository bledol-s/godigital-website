// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'digital': '#4F46E5',    // primary
        'dark': '#0F172A',       // background
        'glass': 'rgba(255,255,255,0.05)'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite'
      }
    }
  },
  plugins: [],
}