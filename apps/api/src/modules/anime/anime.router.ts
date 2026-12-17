import { Router } from 'express';
import { z } from 'zod';

import { CACHE_TTL } from '../../config.js';
import { createCache } from '../../lib/cache.js';
import { fetchJson } from '../../lib/fetch-json.js';

// AniList: open, keyless GraphQL API (limit: 90 req/min, hence the cache).
const ANILIST_URL = 'https://graphql.anilist.co';
const PAGE_SIZE = 24;

const QUERY = `
  query ($page: Int, $perPage: Int, $search: String, $sort: [MediaSort]) {
    Page(page: $page, perPage: $perPage) {
      pageInfo { hasNextPage }
      media(type: ANIME, search: $search, sort: $sort, isAdult: false) {
        id siteUrl episodes seasonYear genres averageScore
        title { romaji english }
        coverImage { extraLarge color }
      }
    }
  }`;

const Query = z.object({
  q: z.string().trim().max(80).optional(),
  page: z.coerce.number().int().min(1).max(100).default(1),
});

const Upstream = z.object({
  data: z.object({
    Page: z.object({
      pageInfo: z.object({ hasNextPage: z.boolean() }),
      media: z.array(
        z.object({
          id: z.number(),
          siteUrl: z.string(),
          episodes: z.number().nullable(),
          seasonYear: z.number().nullable(),
          genres: z.array(z.string()),
          averageScore: z.number().nullable(),
          title: z.object({ romaji: z.string().nullable(), english: z.string().nullable() }),
          coverImage: z.object({ extraLarge: z.string().nullable(), color: z.string().nullable() }),
        }),
      ),
    }),
  }),
});

export type AnimePage = {
  hasNext: boolean;
  items: {
    id: number;
    url: string;
    title: string;
    image: string | null;
    color: string | null;
    score: number | null;
    episodes: number | null;
    year: number | null;
    genres: string[];
  }[];
};

const cached = createCache<AnimePage>(CACHE_TTL.anime);

export const animeRouter = Router().get('/', async (req, res) => {
  const { q, page } = Query.parse(req.query);
  const data = await cached(`${q ?? ''}:${page}`, async () => {
    const raw = Upstream.parse(
      await fetchJson(ANILIST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          query: QUERY,
          variables: { page, perPage: PAGE_SIZE, search: q || undefined, sort: q ? 'SEARCH_MATCH' : 'TRENDING_DESC' },
        }),
      }),
    );
    const { pageInfo, media } = raw.data.Page;
    return {
      hasNext: pageInfo.hasNextPage,
      items: media.map((a) => ({
        id: a.id,
        url: a.siteUrl,
        title: a.title.english ?? a.title.romaji ?? '—',
        image: a.coverImage.extraLarge,
        color: a.coverImage.color,
        score: a.averageScore === null ? null : a.averageScore / 10,
        episodes: a.episodes,
        year: a.seasonYear,
        genres: a.genres,
      })),
    };
  });
  res.json(data);
});
