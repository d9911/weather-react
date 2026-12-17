// ponytail: in-process TTL cache, swap for Redis when the API runs as several replicas
export function createCache<T>(ttlMs: number, maxEntries = 500) {
  const store = new Map<string, { value: T; expires: number }>();

  return async function cached(key: string, load: () => Promise<T>): Promise<T> {
    const hit = store.get(key);
    if (hit && hit.expires > Date.now()) return hit.value;
    const value = await load();
    if (store.size >= maxEntries) store.delete(store.keys().next().value!);
    store.set(key, { value, expires: Date.now() + ttlMs });
    return value;
  };
}
