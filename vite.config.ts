import { sveltekit } from '@sveltejs/kit/vite';
import { SvelteKitPWA } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit(),
		SvelteKitPWA({
			registerType: 'prompt',
			injectRegister: 'auto',
			strategies: 'generateSW',
			manifest: {
				name: 'Brot – Backen & Sauerteig',
				short_name: 'Brot',
				description: 'Brot backen, Sauerteig führen, Wissen sammeln.',
				theme_color: '#2a1d10',
				background_color: '#f4ede0',
				display: 'standalone',
				orientation: 'portrait',
				start_url: '/',
				scope: '/',
				lang: 'de',
				icons: [
					{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
					{ src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
					{
						src: '/icons/icon-maskable-512.png',
						sizes: '512x512',
						type: 'image/png',
						purpose: 'maskable'
					}
				]
			},
			workbox: {
				globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff,woff2}'],
				navigateFallback: '/',
				cleanupOutdatedCaches: true
			},
			devOptions: {
				enabled: false,
				type: 'module'
			}
		})
	]
});
