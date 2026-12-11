import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          dark: '#0C0A09',
          roast: '#1C1613',
          amber: '#D97706',
          crema: '#F59E0B',
          stone: '#EFECE6'
        }
      }
    },
  },
  plugins: [],
};

export default config;
