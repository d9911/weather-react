import pg from 'pg';
import { env } from '../config.js';
import { HttpError } from '../lib/errors.js';

const pool = env.DATABASE_URL ? new pg.Pool({ connectionString: env.DATABASE_URL }) : null;

/** Weather and anime work without a database; only todos need it. */
export function db() {
  if (!pool) throw new HttpError(503, 'Database is not configured (DATABASE_URL)');
  return pool;
}

// ponytail: one idempotent schema, add a migration tool once the schema starts changing
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS todos (
    id         SERIAL PRIMARY KEY,
    title      TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
    done       BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
`;

export async function migrate() {
  if (!pool) {
    console.warn('DATABASE_URL is not set: todos are disabled');
    return;
  }
  await pool.query(SCHEMA);
}
