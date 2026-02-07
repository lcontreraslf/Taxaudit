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
        // Dark mode colors (default)
        'corporate-dark': '#0B1C2D',
        'corporate-darker': '#111827',
        'corporate-emerald': '#10B981',      // Primary emerald (Emerald 500)
        'corporate-emerald-light': '#34D399', // Light emerald (Emerald 400)
        'corporate-emerald-dark': '#059669',  // Dark emerald for hover (Emerald 600)
        'border-subtle': '#1F2937',
        'border-light': '#374151',
        'text-primary': '#F9FAFB',
        'text-secondary': '#D1D5DB',
        'text-muted': '#9CA3AF',

        // Light mode colors
        'light-bg': '#F9FAFB',
        'light-bg-secondary': '#FFFFFF',
        'light-border': '#E5E7EB',
        'light-border-subtle': '#F3F4F6',
        'light-text-primary': '#111827',
        'light-text-secondary': '#4B5563',
        'light-text-muted': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
    },
  },
  plugins: [],
}


