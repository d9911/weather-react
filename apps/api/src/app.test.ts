import request from 'supertest';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { app } from './app.js';

afterEach(() => vi.unstubAllGlobals());

describe('API', () => {
  test('health check', async () => {
    await request(app).get('/api/health').expect(200, { status: 'ok' });
  });

  test('rejects invalid coordinates with 400', async () => {
    const res = await request(app).get('/api/weather?lat=999&lon=0').expect(400);
    expect(res.body.error).toBe('Invalid request');
  });

  test('unknown API routes return JSON 404', async () => {
    await request(app).get('/api/nope').expect(404, { error: 'Not found' });
  });

  test('todos answer 503 when no database is configured', async () => {
    await request(app).get('/api/todos').expect(503);
  });

  test('upstream outage becomes 502, not a hang', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const res = await request(app).get('/api/geo/search?q=Paris').expect(502);
    expect(res.body.error).toMatch(/unreachable/);
  });
});
