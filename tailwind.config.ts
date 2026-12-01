import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Globe theme: deep navy + gold, orange #ffa51f accents.
        ink: '#0b1226',
        card: '#ffffff',
        card2: '#fdf6e3',
        brand: { DEFAULT: '#c9a227', light: '#e3c766', dark: '#8a6d1a' },
        navy: { DEFAULT: '#0e1a3d', light: '#1b2c5e', deep: '#081233' },
        gold: { DEFAULT: '#c9a227', light: '#e3c766', dark: '#8a6d1a' },
        electric: { DEFAULT: '#c9a227', light: '#e3c766', dark: '#8a6d1a' },
        accent: '#ffa51f',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
