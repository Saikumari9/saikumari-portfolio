/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#05070D',
          secondary: '#0B1220',
          card: '#0B1220',
        },
        accent: {
          cyan: '#55C7E8',
          blue: '#4779B8',
          purple: '#4C326F',
          violet: '#4C326F',
          pink: '#55C7E8',
        },
        text: {
          primary: '#F5F7FA',
          secondary: '#A7B0C0',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.10)',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 8px 28px rgba(0, 0, 0, 0.45)',
        'glow-cyan': '0 0 20px rgba(85, 199, 232, 0.18)',
        'glow-violet': '0 0 20px rgba(76, 50, 111, 0.28)',
      },
    },
  },
  plugins: [],
};
