import { useInfiniteQuery } from '@tanstack/react-query';
import { http } from '@/shared/api';
import type { AnimePage } from '../model';

export const useAnimeList = (query: string) =>
  useInfiniteQuery({
    queryKey: ['anime', query],
    queryFn: ({ pageParam }) =>
      http<AnimePage>(`/anime?page=${pageParam}${query ? `&q=${encodeURIComponent(query)}` : ''}`),
    initialPageParam: 1,
    getNextPageParam: (last, _all, page) => (last.hasNext ? page + 1 : undefined),
    staleTime: 30 * 60_000,
  });
