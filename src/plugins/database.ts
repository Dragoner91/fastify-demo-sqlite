import type { FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';

const dbSetupPlugin: FastifyPluginAsync = async (fastify): Promise<void> => {
	await fastify.db.run(`
		CREATE TABLE IF NOT EXISTS tickets (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT NOT NULL,
			description TEXT NOT NULL,
			priority TEXT NOT NULL,
			status TEXT NOT NULL,
			created_at TEXT NOT NULL DEFAULT (datetime('now'))
		)
	`);
};

export default fp(dbSetupPlugin, {
	name: 'db-setup-plugin',
});

