import type { PageLoad } from './$types';
export const csr = true;

// since there's no dynamic data here, we can prerender
// it so that it gets served as a static asset in production
export const prerender = true;

export const load: PageLoad = () => ({
	seo: {
		title: 'Fotogalerie: Einblicke in unsere Tanzarbeit | Tanzimpulse',
		description:
			'Entdecke in unserer Fotogalerie Eindrücke aus der Tanzarbeit von Tanzimpulse und lass dich von Bewegung, Ausdruck und Kreativität inspirieren.'
	}
});
