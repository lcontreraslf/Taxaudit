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
        'text-primary': '#F9FAFB', // Mantener para elementos fuera de modales
        'text-secondary': '#D1D5DB', // Mantener para elementos fuera de modales
        'text-muted': '#9CA3AF', // Mantener para elementos fuera de modales
        // Modal/Form text colors (grises azulados)
        'modal-text-primary': '#E6E9F0', // Texto principal en modales (labels, valores en inputs)
        'modal-text-secondary': '#B8C5D6', // Texto secundario (placeholders, descripciones opcionales)
        'modal-text-disabled': '#7A8BA8', // Texto deshabilitado o de bajo énfasis
        'button-primary-bg': '#5D87FF', // Fondo de botones primarios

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


