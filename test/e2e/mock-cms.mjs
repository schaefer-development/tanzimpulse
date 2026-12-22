import { createServer } from 'node:http';
import { seminar } from './seminar.mjs';

/** @type {{ name: string, variables: Record<string, unknown> }[]} */
const mutations = [];

createServer(async (request, response) => {
	response.setHeader('Content-Type', 'application/json');
	if (request.method === 'GET') return response.end(JSON.stringify(mutations));

	const { query, variables } = JSON.parse(Buffer.concat(await request.toArray()).toString());
	const mutation = query.match(/\b(?:upsert|publish)Teilnehmer\b/)?.[0];
	if (mutation) {
		mutations.push({ name: mutation, variables });
		const teilnehmer = { id: 'teilnehmer', ...variables, seminare: [seminar] };
		return response.end(JSON.stringify({ data: { teilnehmer } }));
	}

	const data = {
		seminar: variables?.url === seminar.url ? seminar : null,
		seminare: [seminar],
		neuigkeiten: []
	};
	response.end(JSON.stringify({ data }));
}).listen(4000, '127.0.0.1');
