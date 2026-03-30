/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        fintracker: {
          primary: '#10b981',
          secondary: '#34d399',
          accent: '#6ee7b7',
          neutral: '#1f2937',
          'base-100': '#111827',
          'base-200': '#1f2937',
          'base-300': '#374151',
          info: '#3b82f6',
          success: '#22c55e',
          warning: '#eab308',
          error: '#ef4444',
        },
      },
    ],
    darkTheme: 'fintracker',
  },
};
