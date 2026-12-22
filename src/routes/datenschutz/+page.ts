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
		title: 'Datenschutz | Tanzimpulse bei interKultur',
		description:
			'Informationen zum Datenschutz bei Tanzimpulse: Erfahre, wie deine personenbezogenen Daten bei der Nutzung unserer Website und bei Anmeldungen verarbeitet werden.'
	}
});
