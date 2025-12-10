import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1A2A4B',
        'soft-gray': '#F5F5F7',
        slate: '#6B7280',
        'accent-blue': '#3B82F6',
        background: '#F9FAFB',
      },
    },
  },
  plugins: [],
}
export default config

