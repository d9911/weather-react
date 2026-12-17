import { Router } from 'express';
import { z } from 'zod';

import { CACHE_TTL } from '../../config.js';
import { createCache } from '../../lib/cache.js';
import { fetchJson } from '../../lib/fetch-json.js';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const MAX_RESULTS = 8;

const Query = z.object({
  q: z.string().trim().min(2).max(80),
  lang: z.enum(['en', 'ru', 'es', 'ko']).default('en'),
});

const Upstream = z.object({
  results: z
    .array(
      z.object({
        id: z.number(),
        name: z.string(),
        latitude: z.number(),
        longitude: z.number(),
        country: z.string().optional(),
        country_code: z.string().optional(),
        admin1: z.string().optional(),
      }),
    )
    .optional(),
});

export type City = { id: number; name: string; region: string; country: string; lat: number; lon: number };

const cached = createCache<City[]>(CACHE_TTL.geo);

export const geoRouter = Router().get('/search', async (req, res) => {
  const { q, lang } = Query.parse(req.query);
  const cities = await cached(`${lang}:${q.toLowerCase()}`, async () => {
    const url = new URL(GEOCODING_URL);
    url.search = new URLSearchParams({ name: q, language: lang, count: String(MAX_RESULTS) }).toString();
    const { results = [] } = Upstream.parse(await fetchJson(url));
    return results.map((r) => ({
      id: r.id,
      name: r.name,
      region: r.admin1 ?? '',
      country: r.country ?? r.country_code ?? '',
      lat: r.latitude,
      lon: r.longitude,
    }));
  });
  res.json(cities);
});
