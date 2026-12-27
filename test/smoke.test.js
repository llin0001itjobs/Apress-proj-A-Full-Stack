import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';

test('GET / returns ok JSON', async () => {
  const res = await app.request('http://127.0.0.1/');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok', path: '/' });
});