import type { FastifyInstance } from 'fastify';
import { eq } from 'drizzle-orm';
import { db, schema } from '../db/index.js';

export async function cooperativeRoutes(app: FastifyInstance) {
  app.get('/', async (_request, reply) => {
    const cooperatives = await db.select().from(schema.cooperatives);
    return reply.send(cooperatives);
  });

  app.get<{ Params: { id: string } }>('/:id', async (request, reply) => {
    const { id } = request.params;
    const [cooperative] = await db
      .select()
      .from(schema.cooperatives)
      .where(eq(schema.cooperatives.id, id));

    if (!cooperative) {
      return reply.status(404).send({ error: 'Cooperative not found' });
    }
    return reply.send(cooperative);
  });

  app.post('/', async (request, reply) => {
    const body = request.body as typeof schema.cooperatives.$inferInsert;
    const [cooperative] = await db
      .insert(schema.cooperatives)
      .values(body)
      .returning();
    return reply.status(201).send(cooperative);
  });

  app.put<{ Params: { id: string } }>('/:id', async (request, reply) => {
    const { id } = request.params;
    const body = request.body as Partial<typeof schema.cooperatives.$inferInsert>;
    const [updated] = await db
      .update(schema.cooperatives)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(schema.cooperatives.id, id))
      .returning();

    if (!updated) {
      return reply.status(404).send({ error: 'Cooperative not found' });
    }
    return reply.send(updated);
  });
}
