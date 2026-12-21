export const SITE_URL = 'https://tanzimpulse.de';
export const SITE_NAME = 'Tanzimpulse bei interKultur';

const DEFAULT_IMAGE = '/images/startpage/ausbildungen25.jpg';
const DEFAULT_IMAGE_ALT = 'Tanzpädagogik bei Tanzimpulse';

export type PageMetadata = {
	title: string;
	description: string;
	image?: string;
	imageAlt?: string;
	canonicalPath?: string;
};

export function canonicalUrl(pathname: string) {
	const url = new URL(SITE_URL);
	url.pathname = pathname.replace(/\/+$/, '') || '/';
	return url.href;
}

export function seminarPath(seminar: Pick<Seminar, 'format' | 'url'>) {
	return `/${seminar.format}/${encodeURIComponent(seminar.url)}`;
}

export function seminarMetadata(seminar: Seminar): PageMetadata {
	return {
		title: `${seminar.titel} | Tanzimpulse`,
		description:
			seminar.kurzbeschreibung?.trim() ||
			`Informationen und Anmeldung: ${seminar.titel} bei Tanzimpulse.`,
		image: seminar.bild?.original || seminar.bild?.medium,
		imageAlt: seminar.titel,
		canonicalPath: seminarPath(seminar)
	};
}

export const errorPageMetadata: PageMetadata = {
	title: SITE_NAME,
	description: 'Ausbildungen und Fortbildungen in Tanzpädagogik bei Tanzimpulse und interKultur.'
};

export function headTags(pathname: string, metadata: PageMetadata) {
	return {
		title: metadata.title,
		description: metadata.description,
		canonical: canonicalUrl(metadata.canonicalPath ?? pathname),
		image: new URL(metadata.image || DEFAULT_IMAGE, SITE_URL).href,
		imageAlt: metadata.imageAlt || DEFAULT_IMAGE_ALT
	};
}
