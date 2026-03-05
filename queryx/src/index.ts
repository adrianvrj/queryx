import { Hono } from 'hono';
import { z } from 'zod';
import { zValidator } from '@hono/zod-validator';

const app = new Hono();

// Schemas
const SearchQuerySchema = z.object({
  q: z.string().describe('Search query')
});

/**
 * GET /v1/search
 * Paid search endpoint
 */
app.get('/v1/search', zValidator('query', SearchQuerySchema), (c) => {
  const { q } = c.req.valid('query');
  
  // Simulation of a search result
  return c.json({
    query: q,
    answer: `Simulated answer for: ${q}`,
    sources: [
      { title: "Source 1", url: "https://example.com/1" }
    ],
    confidence: 0.95,
    freshness: { fetchedAt: new Date().toISOString(), resultsAge: "1h" },
    model: "gpt-4o-mini",
    tokens: { in: 150, out: 300 }
  });
});

app.get('/health', (c) => c.json({ status: 'ok' }));

export default {
  port: 3000,
  fetch: app.fetch,
};
