import { createServer } from 'node:http';
import { fullyBookedSeminar, seminar } from './seminar.mjs';

const seminare = [seminar, fullyBookedSeminar];

/** @type {{ name: string, variables: Record<string, unknown> }[]} */
const mutations = [];

createServer(async (request, response) => {
	response.setHeader('Content-Type', 'application/json');
	if (request.method === 'GET') return response.end(JSON.stringify(mutations));

	const { query, variables } = JSON.parse(Buffer.concat(await request.toArray()).toString());
	const requested = seminare.filter(({ url }) => url === variables?.url);
	const mutation = query.match(/\b(?:upsert|publish)Teilnehmer\b/)?.[0];
	if (mutation) {
		mutations.push({ name: mutation, variables });
		const teilnehmer = { id: 'teilnehmer', ...variables, seminare: requested };
		return response.end(JSON.stringify({ data: { teilnehmer } }));
	}

	const data = {
		seminar: requested[0] ?? null,
		seminare,
		neuigkeiten: []
	};
	response.end(JSON.stringify({ data }));
}).listen(4000, '127.0.0.1');
