import type { FastifyInstance } from 'fastify';
import { Ticket, Priority, Status } from '../types/Ticket';

// Route type helpers
type CreateTicketRoute = {
  Body: Omit<Ticket, 'id' | 'created_at' | 'status'>;
  Reply: { id: number; title: string; status: Status };
};

export default async function ticketRoutes(fastify: FastifyInstance) {

  // GET /tickets - list tickets (optional priority filter)
  fastify.get('/tickets', async (request, reply) => {
    const { priority } = request.query as { priority?: Priority };

    if (priority) {
        return reply.code(200).send(
          await fastify.db.all<Ticket[]>(
            'SELECT * FROM tickets WHERE priority = ? ORDER BY created_at DESC',
            [priority]
          )
        );
      }

      return reply.code(200).send(
        await fastify.db.all<Ticket[]>(
          'SELECT * FROM tickets ORDER BY created_at DESC'
        )
      );
  });

  // POST /tickets - create a new ticket
  fastify.post<CreateTicketRoute>('/tickets', async (request, reply) => {
      const { title, description, priority } = request.body;

      const result = await fastify.db.run(
        'INSERT INTO tickets (title, description, priority, status) VALUES (?, ?, ?, ?)',
        [title, description, priority || Priority.MEDIUM, Status.OPEN]
      );

      return reply.code(201).send({
        id: result.lastID as number,
        title,
        status: Status.OPEN,
      });
  });

  // PATCH /tickets/:id - update ticket status
  fastify.patch('/tickets/:id', async (request, reply) => {
      const { id } = request.params as { id: string };
      const { status } = request.body as { status: Status };

      await fastify.db.run(
        'UPDATE tickets SET status = ? WHERE id = ?',
        [status, id]
      );

      return reply.code(200).send({ success: true });
  });
}