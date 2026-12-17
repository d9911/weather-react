import { Router } from 'express';
import { z } from 'zod';

import { getForecast } from './weather.service.js';

const Query = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lon: z.coerce.number().min(-180).max(180),
});

export const weatherRouter = Router().get('/', async (req, res) => {
  const { lat, lon } = Query.parse(req.query);
  res.json(await getForecast(lat, lon));
});
