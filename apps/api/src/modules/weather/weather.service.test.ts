import { expect, test } from 'vitest';

import { normalizeForecast, OpenMeteoResponse } from './weather.service.js';

const hours = Array.from({ length: 48 }, (_, i) => `2026-12-17T${String(i % 24).padStart(2, '0')}:00`);

const raw = OpenMeteoResponse.parse({
  timezone: 'Europe/Moscow',
  current: {
    time: '2026-12-17T10:45',
    temperature_2m: -3,
    apparent_temperature: -7,
    relative_humidity_2m: 80,
    wind_speed_10m: 12,
    wind_direction_10m: 200,
    pressure_msl: 1012,
    cloud_cover: 90,
    precipitation: 0,
    weather_code: 71,
    is_day: 1,
  },
  hourly: {
    time: hours,
    temperature_2m: hours.map((_, i) => i),
    weather_code: hours.map(() => 3),
    precipitation_probability: hours.map(() => null),
    is_day: hours.map(() => 1),
  },
  daily: {
    time: ['2026-12-17'],
    weather_code: [71],
    temperature_2m_max: [-1],
    temperature_2m_min: [-8],
    sunrise: ['2026-12-17T08:55'],
    sunset: ['2026-12-17T15:58'],
    precipitation_probability_max: [60],
    uv_index_max: [0.4],
  },
});

test('hourly window starts at the current hour and holds 24 points', () => {
  const f = normalizeForecast(raw);
  expect(f.hourly).toHaveLength(24);
  expect(f.hourly[0]?.time).toBe('2026-12-17T10:00');
  expect(f.hourly[0]?.temperature).toBe(10);
  expect(f.hourly[0]?.precipitationProbability).toBe(0);
});

test('maps current conditions to domain names', () => {
  const f = normalizeForecast(raw);
  expect(f.current).toMatchObject({ temperature: -3, feelsLike: -7, code: 71, isDay: true });
  expect(f.daily[0]).toMatchObject({ max: -1, min: -8, uvIndex: 0.4 });
});
