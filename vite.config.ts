import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-netlify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
	ssr: {
		// Bundle the CommonJS sanitizer and its ESM parser for Netlify Functions.
		noExternal: command === 'build' ? ['sanitize-html', 'htmlparser2'] : []
	},
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter()
		}),
		tailwindcss()
	]
}));
