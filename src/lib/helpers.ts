export const dateFormat = new Intl.DateTimeFormat('de-DE', {
	dateStyle: 'short',
	timeStyle: 'short'
});

export function overbooked(seminar: Seminar) {
	if (!seminar.maximaleAnzahlTeilnehmer) return false;
	return seminar.teilnehmer.length >= seminar.maximaleAnzahlTeilnehmer;
}
export function onlyUnique(k: Identifiable, index: number, kategorien: Identifiable[]) {
	return kategorien.map((k) => k.id).indexOf(k.id) === index;
}

export function addTransientSelected(selectedIds?: string[]) {
	return selectedIds?.length
		? (kategorie: Kategorie) => ({ ...kategorie, selected: selectedIds.includes(kategorie.id) })
		: (kategorie: Kategorie) => ({ ...kategorie, selected: true });
}

export function filterByKategorien<T extends Pick<Seminar, 'kategorien'>>(
	seminare: T[],
	kategorien: Kategorie[]
) {
	const selected = kategorien.filter((k) => k.selected);
	if (selected.length === 0 || selected.length === kategorien.length) return seminare;
	const selectedIds = selected.map((k) => k.id);
	return seminare.filter((s) => s.kategorien.some((k) => selectedIds.includes(k.id)));
}

// A little silly, but offers graphQL syntax highlighting in the editor
export const gql = String.raw;

export const graphQLError = { message: 'GraphQL Fehler' };

function eventDateTime(value: Date | string | null | undefined) {
	return value instanceof Date ? (value.toJSON() ?? undefined) : (value ?? undefined);
}

export function getSeminarEventData(seminar: Seminar) {
	return {
		name: seminar.titel,
		startDate: eventDateTime(seminar.datum),
		endDate: eventDateTime(seminar.endOfEvent),
		venueAddress: seminar.veranstaltungsort?.adresse,
		imageUrl: seminar.bild?.medium,
		description: seminar.kurzbeschreibung,
		bookingUrl: `https://tanzimpulse.de/${seminar.format}/${seminar.url}`,
		price: seminar.preis?.toString(),
		performerName: seminar.referenten.map((referent) => referent.name).join(', ')
	};
}
