import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		fontFamily: {
  			sans: ['var(--font-inter)', 'sans-serif'],
  			mono: ['var(--font-mono)', 'monospace'],
  			display: ['var(--font-display)', 'sans-serif'],
  		},
  		colors: {
  			stone: {
  				50: '#fafaf9',
  				100: '#f5f5f4',
  				200: '#e7e5e4',
  				300: '#d6d3d1',
  				400: '#a8a29e',
  				500: '#78716c',
  				600: '#57534e',
  				700: '#44403c',
  				800: '#292524',
  				900: '#1c1917',
  			},
  			'surface-light': '#EAEAE5',
  			background: '#EAEAE5',
  			foreground: '#1c1917',
  			card: {
  				DEFAULT: 'rgba(255, 255, 255, 0.6)',
  				foreground: '#1c1917'
  			},
  			primary: {
  				DEFAULT: '#1c1917',
  				foreground: '#fafaf9'
  			},
  			border: '#d6d3d1',
  		},
  		animation: {
  			'spin-slow': 'spin 8s linear infinite',
  			'shimmer': 'shimmer 2s linear infinite',
  			'float': 'float 6s ease-in-out infinite',
  		},
  		keyframes: {
  			shimmer: {
  				from: { backgroundPosition: '0 0' },
  				to: { backgroundPosition: '-200% 0' }
  			},
  			float: {
  				'0%, 100%': { transform: 'translateY(0)' },
  				'50%': { transform: 'translateY(-20px)' },
  			}
  		},
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
