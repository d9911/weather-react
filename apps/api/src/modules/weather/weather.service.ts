import { z } from 'zod';

import { CACHE_TTL } from '../../config.js';
import { createCache } from '../../lib/cache.js';
import { fetchJson } from '../../lib/fetch-json.js';

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';
/** Hours shown in the hourly strip. */
const HOURLY_WINDOW = 24;
const FORECAST_DAYS = 7;

const nums = z.array(z.number().nullable());
const strs = z.array(z.string());

export const OpenMeteoResponse = z.object({
  timezone: z.string(),
  current: z.object({
    time: z.string(),
    temperature_2m: z.number(),
    apparent_temperature: z.number(),
    relative_humidity_2m: z.number(),
    wind_speed_10m: z.number(),
    wind_direction_10m: z.number(),
    pressure_msl: z.number(),
    cloud_cover: z.number(),
    precipitation: z.number(),
    weather_code: z.number(),
    is_day: z.number(),
  }),
  hourly: z.object({
    time: strs,
    temperature_2m: nums,
    weather_code: nums,
    precipitation_probability: nums,
    is_day: nums,
  }),
  daily: z.object({
    time: strs,
    weather_code: nums,
    temperature_2m_max: nums,
    temperature_2m_min: nums,
    sunrise: strs,
    sunset: strs,
    precipitation_probability_max: nums,
    uv_index_max: nums,
  }),
});

export type Forecast = ReturnType<typeof normalizeForecast>;

export function normalizeForecast(raw: z.infer<typeof OpenMeteoResponse>) {
  const { current: c, hourly: h, daily: d } = raw;
  // Hourly times are local "YYYY-MM-DDTHH:00", current is "YYYY-MM-DDTHH:MM": compare by hour prefix.
  const start = Math.max(
    0,
    h.time.findIndex((t) => t.slice(0, 13) === c.time.slice(0, 13)),
  );

  return {
    timezone: raw.timezone,
    current: {
      time: c.time,
      temperature: c.temperature_2m,
      feelsLike: c.apparent_temperature,
      humidity: c.relative_humidity_2m,
      windSpeed: c.wind_speed_10m,
      windDirection: c.wind_direction_10m,
      pressure: c.pressure_msl,
      cloudCover: c.cloud_cover,
      precipitation: c.precipitation,
      code: c.weather_code,
      isDay: c.is_day === 1,
    },
    hourly: h.time.slice(start, start + HOURLY_WINDOW).map((time, i) => ({
      time,
      temperature: h.temperature_2m[start + i] ?? 0,
      code: h.weather_code[start + i] ?? 0,
      precipitationProbability: h.precipitation_probability[start + i] ?? 0,
      isDay: h.is_day[start + i] === 1,
    })),
    daily: d.time.map((date, i) => ({
      date,
      code: d.weather_code[i] ?? 0,
      max: d.temperature_2m_max[i] ?? 0,
      min: d.temperature_2m_min[i] ?? 0,
      sunrise: d.sunrise[i] ?? '',
      sunset: d.sunset[i] ?? '',
      precipitationProbability: d.precipitation_probability_max[i] ?? 0,
      uvIndex: d.uv_index_max[i] ?? 0,
    })),
  };
}

const cached = createCache<Forecast>(CACHE_TTL.weather);

export function getForecast(lat: number, lon: number) {
  // ~1 km grid is plenty for weather and keeps the cache hit rate high.
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  return cached(key, async () => {
    const url = new URL(OPEN_METEO_URL);
    url.search = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      timezone: 'auto',
      forecast_days: String(FORECAST_DAYS),
      current:
        'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover,precipitation,weather_code,is_day',
      hourly: 'temperature_2m,weather_code,precipitation_probability,is_day',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,uv_index_max',
    }).toString();
    return normalizeForecast(OpenMeteoResponse.parse(await fetchJson(url)));
  });
}
