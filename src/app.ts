import Fastify from 'fastify'
import { fpSqlitePlugin } from 'fastify-sqlite-typed';
import dbSetupPlugin from './plugins/database';
import ticketRoutes from './routes/tickets';

const PORT = 3000;

const fastify = Fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname'
      },
    },
  }
})

const start = async () => {
  try {

    //register sqlite database
    await fastify.register(fpSqlitePlugin, {
      dbFilename: ":memory:",
    });

    // initialize database table
    await fastify.register(dbSetupPlugin).then(() => {
      fastify.log.info('Database setup completed');
    })

    //register ticket route
    fastify.register(ticketRoutes);
    fastify.log.info('Ticket route registered');


    await fastify.listen({ port: PORT });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();