import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				// Warme, brotige Farbpalette – Pergament, Krume, Kruste, Feuer
				parchment: {
					50: '#faf6ef',
					100: '#f4ede0',
					200: '#e8dcc4',
					300: '#d9c69f',
					400: '#c7ab78'
				},
				crust: {
					50: '#f6efe5',
					100: '#e8d8bf',
					200: '#cdb084',
					300: '#a87f4c',
					400: '#7d5a32',
					500: '#5a3f23',
					600: '#3f2c18',
					700: '#2a1d10'
				},
				ember: {
					400: '#d96d3b',
					500: '#a0432a',
					600: '#7a2f1c'
				}
			},
			fontFamily: {
				display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
				sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif']
			},
			letterSpacing: {
				'tight-display': '-0.02em'
			}
		}
	},
	plugins: []
} satisfies Config;
