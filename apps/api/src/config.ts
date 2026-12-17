import { z } from 'zod';

const Env = z.object({
  PORT: z.coerce.number().int().default(3003),
  DATABASE_URL: z.string().url().optional(),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
});

export const env = Env.parse(process.env);

/** How long upstream responses stay in memory, ms. */
export const CACHE_TTL = {
  weather: 10 * 60_000,
  geo: 24 * 60 * 60_000,
  anime: 30 * 60_000,
} as const;

/** Upstream request timeout, ms. */
export const UPSTREAM_TIMEOUT_MS = 8_000;
