import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// Whether the returned data contains `seo` is enforced by svelte-check through the required
// `seo` field in App.PageData. TypeScript cannot detect a page without any load function.
const routes = fileURLToPath(new URL('../src/routes', import.meta.url));
const typedLoad =
	/export const load\s*(:\s*Page(Server)?Load\b|=[\s\S]*satisfies\s+Page(Server)?Load\b)/;

for (const page of globSync('**/+page.svelte', { cwd: routes })) {
	const directory = dirname(page);
	const route = directory === '.' ? '/' : `/${directory}`;

	test(`${route} liefert SEO-Metadaten über eine typisierte load-Funktion`, () => {
		const loadSources = ['+page.ts', '+page.server.ts']
			.map((file) => join(routes, directory, file))
			.flatMap((file) => {
				try {
					return [readFileSync(file, 'utf8')];
				} catch {
					return [];
				}
			});

		assert.ok(
			loadSources.some((source) => typedLoad.test(source)),
			`${join('src/routes', page)} braucht daneben eine +page.ts oder +page.server.ts mit ` +
				`"export const load: PageLoad" bzw. "PageServerLoad", die { seo: { title, description } } zurückgibt.`
		);
	});
}
