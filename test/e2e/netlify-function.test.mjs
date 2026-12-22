import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { fullyBookedSeminar, seminar } from './seminar.mjs';

const origin = 'http://localhost';
const lambda = 'http://127.0.0.1:8080/2015-03-31/functions/function/invocations';
const cms = 'http://127.0.0.1:4000';
const mailpit = 'http://127.0.0.1:8025/api/v1/search';
const seminarPath = `/workshop/${seminar.url}`;

// https://docs.hcaptcha.com/#integration-testing-test-keys
const hcaptcha = {
	secret: '0x0000000000000000000000000000000000000000',
	response: '10000000-aaaa-bbbb-cccc-000000000001'
};

/**
 * @param {string} path
 * @param {{ method?: string, headers?: Record<string, string>, body?: string }} [options]
 */
const request = async (path, { method = 'GET', headers = {}, body = '' } = {}) => {
	const event = {
		rawUrl: origin + path,
		rawQuery: '',
		path,
		httpMethod: method,
		headers: { accept: 'text/html', ...headers },
		multiValueHeaders: {},
		queryStringParameters: {},
		multiValueQueryStringParameters: {},
		body,
		isBase64Encoded: false
	};
	const result = await fetch(lambda, { method: 'POST', body: JSON.stringify(event) });
	const payload = await result.text();
	const [metadata, ...content] = payload.split('\0'.repeat(8));
	const { statusCode, multiValueHeaders, errorMessage } = JSON.parse(metadata);
	assert.ok(statusCode, errorMessage);
	return { status: statusCode, headers: multiValueHeaders, body: content.join('') };
};

/**
 * @param {string} email
 * @param {{ url?: string, captchaResponse?: string }} [options]
 */
const register = (email, { url = seminar.url, captchaResponse = hcaptcha.response } = {}) =>
	request(`/workshop/${url}`, {
		method: 'POST',
		headers: { origin, 'content-type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({
			email,
			vorname: '<script>alert(1)</script>Ada',
			nachname: '<b>Lovelace</b>',
			telefon: '<b>0221 123</b>',
			strasse: '<b>Teststraße</b>',
			hausnummer: '<b>1</b>',
			plz: '<b>51069</b>',
			ort: '<b>Köln</b>',
			anmerkung: '<b>Vegetarian</b>',
			datenverarbeitung: 'on',
			'h-captcha-response': captchaResponse
		}).toString()
	});

/** @param {string} email */
const recordedMutations = async (email) => {
	/** @type {{ name: string, variables: Record<string, unknown> }[]} */
	const mutations = await (await fetch(cms)).json();
	return mutations.filter(({ variables }) => variables.email === email);
};

/** @param {string} email */
const receivedMails = async (email) => {
	const query = new URLSearchParams({ query: `to:"${email}"` });
	const { messages } = await (await fetch(`${mailpit}?${query}`)).json();
	return messages;
};

const hcaptchaIsAvailable = async () => {
	try {
		const response = await fetch('https://hcaptcha.com/siteverify', {
			method: 'POST',
			body: new URLSearchParams(hcaptcha),
			signal: AbortSignal.timeout(5000)
		});
		return response.ok;
	} catch {
		return false;
	}
};
const skip = (await hcaptchaIsAvailable()) ? false : 'hCaptcha is not available';
if (skip && process.env.GITHUB_ACTIONS) {
	console.log(`::warning::Registration tests skipped: ${skip}`);
}

test('Lambda runs the pinned Node.js major version', async () => {
	const { headers } = await request(seminarPath);
	const [metadata] = headers['x-nf-invocation-metadata'];
	const { version } = JSON.parse(Buffer.from(metadata, 'base64').toString());
	const pinned = await readFile(new URL('../../.node-version', import.meta.url), 'utf8');
	assert.equal(version.split('.')[0], `v${pinned.split('.')[0]}`);
});

for (const path of ['/workshops', '/ausbildungen']) {
	test(`${path} links to the seminar`, async () => {
		const { status, body } = await request(path);
		assert.equal(status, 200);
		assert.match(body, /href="[^"]*\/workshop\/test-workshop"/);
	});
}

test('the seminar page shows the seminar as its main heading', async () => {
	const { status, body } = await request(seminarPath);
	assert.equal(status, 200);
	assert.match(body.replace(/<!--.*?-->/g, ''), /<h1[^>]*>\s*Test workshop\s*<\/h1>/);
});

test('/sitemap.xml lists the seminar', async () => {
	const { status, body } = await request('/sitemap.xml');
	assert.equal(status, 200);
	assert.ok(body.includes(`${seminarPath}</loc>`));
});

test('a seminar under the wrong prefix redirects to its canonical path', async () => {
	const { status, headers } = await request(`/wrong-prefix/${seminar.url}`);
	assert.equal(status, 308);
	assert.equal(new URL(headers.location[0], origin).pathname, seminarPath);
});

test('an unknown seminar responds with 404', async () => {
	assert.equal((await request('/workshop/unknown')).status, 404);
});

test('a registration is sanitized, stored, published and confirmed by mail', { skip }, async () => {
	const email = `${randomUUID()}@example.org`;
	assert.equal((await register(email)).status, 200);

	const [upsert, publish, ...others] = await recordedMutations(email);
	assert.equal(upsert.name, 'upsertTeilnehmer');
	assert.deepEqual(upsert.variables, {
		url: seminar.url,
		email,
		vorname: 'Ada',
		nachname: 'Lovelace',
		telefon: '0221 123',
		strasse: 'Teststraße',
		hausnummer: '1',
		plz: '51069',
		ort: 'Köln',
		anmerkung: 'Vegetarian',
		datenverarbeitung: true,
		newsletter: false
	});
	assert.equal(publish.name, 'publishTeilnehmer');
	assert.equal(others.length, 0);

	const mails = await receivedMails(email);
	assert.equal(mails.length, 1);
	assert.equal(mails[0].Subject, 'Anmeldung zum Seminar');
});

test(
	'a registration with a rejected captcha is neither stored nor confirmed',
	{ skip },
	async () => {
		const email = `${randomUUID()}@example.org`;
		assert.equal((await register(email, { captchaResponse: 'invalid' })).status, 400);
		assert.deepEqual(await recordedMutations(email), []);
		assert.deepEqual(await receivedMails(email), []);
	}
);

test(
	'a registration for a fully booked seminar is confirmed for the waiting list',
	{ skip },
	async () => {
		const email = `${randomUUID()}@example.org`;
		assert.equal((await register(email, { url: fullyBookedSeminar.url })).status, 200);

		const mails = await receivedMails(email);
		assert.equal(mails.length, 1);
		assert.equal(mails[0].Subject, 'Anmeldung zur Warteliste');
	}
);
