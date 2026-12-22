import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-netlify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
	ssr: {
		noExternal: command === 'build' ? true : ['sanitize-html'],
		optimizeDeps: { include: ['sanitize-html'] }
	},
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter()
		}),
		tailwindcss()
	]
}));
