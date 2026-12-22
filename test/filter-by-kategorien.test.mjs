import assert from 'node:assert/strict';
import test from 'node:test';
import { filterByKategorien } from '../src/lib/helpers.ts';

const ballet = { id: 'ballet', name: 'Ballet' };
const jazz = { id: 'jazz', name: 'Jazz' };

const seminare = [
	{ titel: 'ballet only', kategorien: [ballet] },
	{ titel: 'jazz only', kategorien: [jazz] },
	{ titel: 'ballet and jazz', kategorien: [ballet, jazz] },
	{ titel: 'without category', kategorien: [] }
];

/** @param {string[]} selectedIds */
const listed = (...selectedIds) =>
	filterByKategorien(
		seminare,
		[ballet, jazz].map((k) => ({ ...k, selected: selectedIds.includes(k.id) }))
	).map(({ titel }) => titel);

const all = seminare.map(({ titel }) => titel);

test('all categories selected: lists every seminar, even without a category', () => {
	assert.deepEqual(listed('ballet', 'jazz'), all);
});

test('no category selected: lists every seminar, even without a category', () => {
	assert.deepEqual(listed(), all);
});

test('some categories selected: lists only seminars with one of them', () => {
	assert.deepEqual(listed('ballet'), ['ballet only', 'ballet and jazz']);
	assert.deepEqual(listed('jazz'), ['jazz only', 'ballet and jazz']);
});

test('no seminar has a category: lists every seminar', () => {
	const uncategorized = [{ kategorien: [] }];
	assert.deepEqual(filterByKategorien(uncategorized, []), uncategorized);
});
