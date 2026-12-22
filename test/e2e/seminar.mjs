export const seminar = {
	id: 'seminar',
	titel: 'Test workshop',
	url: 'test-workshop',
	format: 'workshop',
	datum: '2999-01-01T10:00:00Z',
	endOfEvent: '2999-01-02T10:00:00Z',
	updatedAt: '2026-01-01T10:00:00Z',
	kurzbeschreibung: 'Summary',
	beschreibung: { html: '<p>Description</p>' },
	dokumente: [],
	preis: 10,
	maximaleAnzahlTeilnehmer: 10,
	teilnehmer: [],
	kategorien: [{ id: 'kategorie', name: 'Category', seminare: [{ id: 'seminar' }] }],
	veranstaltungsort: null,
	referenten: [],
	bild: null,
	linktovhs: null
};

export const fullyBookedSeminar = {
	...seminar,
	id: 'fully-booked-seminar',
	titel: 'Fully booked workshop',
	url: 'fully-booked-workshop',
	maximaleAnzahlTeilnehmer: 1,
	teilnehmer: [{ id: 'teilnehmer' }]
};
