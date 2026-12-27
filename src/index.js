import { serve } from '@hono/node-server';
import { Hono } from 'hono';

export const app = new Hono();

app.get('/', (c) => c.json({ status: 'ok', path: '/' }));

const isMain =
  process.argv[1] &&
  import.meta.url === new URL(`file://${process.argv[1]}`).href;

if (isMain) {
  serve({ fetch: app.fetch, port: Number(process.env.PORT) || 3000 });
}