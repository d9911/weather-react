import { expect, test } from 'vitest';

import { formatClock, formatWeekday, uvLevel } from './format';

test('prints the wall-clock time from the API as is', () => {
  expect(formatClock('2026-12-17T08:55', 'ru')).toBe('08:55');
});

test('weekday of a date-only string', () => {
  expect(formatWeekday('2026-12-17', 'en')).toBe('Thu');
});

test('uv bands', () => {
  expect(uvLevel(0.4)).toBe('uv.low');
  expect(uvLevel(7.9)).toBe('uv.high');
  expect(uvLevel(11)).toBe('uv.extreme');
});
