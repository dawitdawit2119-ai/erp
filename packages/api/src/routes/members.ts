import type { FastifyInstance } from 'fastify';
import { eq, and } from 'drizzle-orm';
import { db, schema } from '../db/index.js';

export async function memberRoutes(app: FastifyInstance) {
  app.get<{ Querystring: { cooperativeId?: string } }>('/', async (request, reply) => {
    const { cooperativeId } = request.query;
    const query = cooperativeId
      ? db.select().from(schema.members).where(eq(schema.members.cooperativeId, cooperativeId))
      : db.select().from(schema.members);
    const members = await query;
    return reply.send(members);
  });

  app.get<{ Params: { id: string } }>('/:id', async (request, reply) => {
    const { id } = request.params;
    const [member] = await db
      .select()
      .from(schema.members)
      .where(eq(schema.members.id, id));

    if (!member) {
      return reply.status(404).send({ error: 'Member not found' });
    }
    return reply.send(member);
  });

  app.post('/', async (request, reply) => {
    const body = request.body as typeof schema.members.$inferInsert;
    const [member] = await db
      .insert(schema.members)
      .values(body)
      .returning();
    return reply.status(201).send(member);
  });

  app.put<{ Params: { id: string } }>('/:id', async (request, reply) => {
    const { id } = request.params;
    const body = request.body as Partial<typeof schema.members.$inferInsert>;
    const [updated] = await db
      .update(schema.members)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(schema.members.id, id))
      .returning();

    if (!updated) {
      return reply.status(404).send({ error: 'Member not found' });
    }
    return reply.send(updated);
  });

  app.delete<{ Params: { id: string } }>('/:id', async (request, reply) => {
    const { id } = request.params;
    const [deleted] = await db
      .delete(schema.members)
      .where(eq(schema.members.id, id))
      .returning();

    if (!deleted) {
      return reply.status(404).send({ error: 'Member not found' });
    }
    return reply.send({ message: 'Member deleted' });
  });
}
