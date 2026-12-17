import { useQuery } from '@tanstack/react-query';

import { http } from '@/shared/api';

import type { Forecast } from '../model/types';

/** Matches the API cache: no point asking more often. */
const FORECAST_STALE_MS = 10 * 60_000;

export const useForecast = (lat: number, lon: number) =>
  useQuery({
    queryKey: ['forecast', lat.toFixed(2), lon.toFixed(2)],
    queryFn: () => http<Forecast>(`/weather?lat=${lat}&lon=${lon}`),
    staleTime: FORECAST_STALE_MS,
    refetchInterval: FORECAST_STALE_MS,
  });
