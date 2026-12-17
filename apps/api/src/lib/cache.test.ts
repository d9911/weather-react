import { expect, test, vi } from 'vitest';

import { createCache } from './cache.js';

test('returns cached value until TTL expires', async () => {
  vi.useFakeTimers();
  const cached = createCache<number>(1000);
  const load = vi.fn().mockResolvedValueOnce(1).mockResolvedValueOnce(2);

  expect(await cached('k', load)).toBe(1);
  expect(await cached('k', load)).toBe(1);
  vi.advanceTimersByTime(1001);
  expect(await cached('k', load)).toBe(2);
  expect(load).toHaveBeenCalledTimes(2);
  vi.useRealTimers();
});

test('evicts the oldest entry when full', async () => {
  const cached = createCache<string>(10_000, 2);
  const load = vi.fn(async () => 'v');
  await cached('a', load);
  await cached('b', load);
  await cached('c', load);
  await cached('a', load);
  expect(load).toHaveBeenCalledTimes(4);
});
