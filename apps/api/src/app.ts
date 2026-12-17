import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { env } from './config.js';
import { errorHandler } from './lib/errors.js';
import { requestLog } from './lib/request-log.js';
import { animeRouter } from './modules/anime/anime.router.js';
import { geoRouter } from './modules/geo/geo.router.js';
import { todosRouter } from './modules/todos/todos.router.js';
import { weatherRouter } from './modules/weather/weather.router.js';

export const app = express()
  .disable('x-powered-by')
  .use(helmet())
  .use(cors({ origin: env.CORS_ORIGIN.split(',') }))
  .use(express.json({ limit: '10kb' }))
  .use(requestLog)
  .get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  })
  .use('/api/weather', weatherRouter)
  .use('/api/geo', geoRouter)
  .use('/api/anime', animeRouter)
  .use('/api/todos', todosRouter)
  .use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  })
  .use(errorHandler);
