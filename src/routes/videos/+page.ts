import type { PageLoad } from './$types';
import { DEV } from 'esm-env';

// we don't need any JS on this page, though we'll load
// it in dev so that we get hot module replacement
export const csr = DEV;

// since there's no dynamic data here, we can prerender
// it so that it gets served as a static asset in production
export const prerender = true;

export const load: PageLoad = () => ({
	seo: {
		title: 'Videos & Tanzprojekte | Tanzimpulse',
		description:
			'Erlebe Tanzimpulse in Bewegung: Videos von Tanzprojekten und Werkschauen geben Einblicke in unsere tanzpädagogische Arbeit.'
	}
});
