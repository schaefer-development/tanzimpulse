import type { PageServerLoad } from './$types';
import { DEV } from 'esm-env';
import { addTransientSelected } from '#lib/helpers';
import { api } from '#lib/graphql/api';
import { SEMINARE } from '#lib/graphql/queries';

// we don't need any JS on this page, though we'll load
// it in dev so that we get hot module replacement
export const csr = DEV;

export const prerender = false;

const seminarFormat = 'ausbildung';

export const load: PageServerLoad = async ({ url }) => {
	const today = new Date().toISOString();
	const limit = Number.parseInt(url.searchParams.get('limit') || '3');
	const body = await api(SEMINARE, { seminarFormat, limit, today });
	const seminare: Seminar[] = body.data.seminare;
	const selectedKategorieIds = url.searchParams.getAll('kategorie');
	seminare.forEach((s: Seminar) => {
		s.kategorien = s.kategorien.map(addTransientSelected(selectedKategorieIds));
	});

	return {
		seminare,
		seo: {
			title: 'Ausbildungen in Tanzpädagogik | Tanzimpulse',
			description:
				'Werde Tanzpädagogin oder Tanzpädagoge: Entdecke die berufsbegleitenden Ausbildungen, Grundstufen und Aufbaustufen von Tanzimpulse.'
		}
	};
};
