import { UPSTREAM_TIMEOUT_MS } from '../config.js';

import { HttpError } from './errors.js';

export async function fetchJson(url: string | URL, init: RequestInit = {}): Promise<unknown> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) });
  } catch {
    throw new HttpError(502, 'Upstream service is unreachable');
  }
  if (res.status === 429) throw new HttpError(429, 'Upstream rate limit, try again in a moment');
  if (!res.ok) throw new HttpError(502, `Upstream responded with ${res.status}`);
  return res.json();
}
