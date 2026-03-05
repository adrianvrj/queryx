import { describe, it, expect } from 'bun:test';
import server from '../src/index';

const app = { request: server.fetch };

describe('Queryx Search API', () => {
  it('GET /health returns 200', async () => {
    const res = await app.request(new Request('http://localhost/health'));
    expect(res.status).toBe(200);
  });

  it('GET /v1/search returns structured results', async () => {
    const res = await app.request(new Request('http://localhost/v1/search?q=bitcoin'));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.query).toBe('bitcoin');
    expect(data.sources.length).toBeGreaterThan(0);
  });
});
