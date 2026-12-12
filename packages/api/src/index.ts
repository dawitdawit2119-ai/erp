import Fastify from 'fastify';
import cors from '@fastify/cors';
import 'dotenv/config';
import { memberRoutes } from './routes/members.js';
import { cooperativeRoutes } from './routes/cooperatives.js';

const PORT = parseInt(process.env['PORT'] ?? '3000', 10);
const HOST = process.env['HOST'] ?? '0.0.0.0';

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });

app.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

await app.register(cooperativeRoutes, { prefix: '/api/v1/cooperatives' });
await app.register(memberRoutes, { prefix: '/api/v1/members' });

try {
  await app.listen({ port: PORT, host: HOST });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
