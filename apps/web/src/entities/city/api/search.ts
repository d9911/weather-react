import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { http } from '@/shared/api';

import type { Locale } from '@/shared/i18n';

import type { City } from '../model/types';

/** The API needs at least this many characters. */
export const MIN_QUERY_LENGTH = 2;

export const useCitySearch = (query: string, locale: Locale) =>
  useQuery({
    queryKey: ['cities', locale, query.toLowerCase()],
    queryFn: () => http<City[]>(`/geo/search?q=${encodeURIComponent(query)}&lang=${locale}`),
    enabled: query.trim().length >= MIN_QUERY_LENGTH,
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  });
