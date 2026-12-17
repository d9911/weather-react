import { Router } from 'express';
import { z } from 'zod';

import { db } from '../../db/pool.js';
import { HttpError } from '../../lib/errors.js';

const Id = z.object({ id: z.coerce.number().int().positive() });
const Create = z.object({ title: z.string().trim().min(1).max(200) });
const Update = z.object({ title: z.string().trim().min(1).max(200), done: z.boolean() }).partial();

const COLUMNS = 'id, title, done, created_at AS "createdAt"';

export const todosRouter = Router()
  .get('/', async (_req, res) => {
    const { rows } = await db().query(`SELECT ${COLUMNS} FROM todos ORDER BY done, created_at DESC`);
    res.json(rows);
  })
  .post('/', async (req, res) => {
    const { title } = Create.parse(req.body);
    const { rows } = await db().query(`INSERT INTO todos (title) VALUES ($1) RETURNING ${COLUMNS}`, [title]);
    res.status(201).json(rows[0]);
  })
  .patch('/:id', async (req, res) => {
    const { id } = Id.parse(req.params);
    const { title, done } = Update.parse(req.body);
    const { rows } = await db().query(`UPDATE todos SET title = COALESCE($2, title), done = COALESCE($3, done) WHERE id = $1 RETURNING ${COLUMNS}`, [
      id,
      title ?? null,
      done ?? null,
    ]);
    if (!rows[0]) throw new HttpError(404, 'Todo not found');
    res.json(rows[0]);
  })
  .delete('/:id', async (req, res) => {
    const { id } = Id.parse(req.params);
    const { rowCount } = await db().query('DELETE FROM todos WHERE id = $1', [id]);
    if (!rowCount) throw new HttpError(404, 'Todo not found');
    res.sendStatus(204);
  });
