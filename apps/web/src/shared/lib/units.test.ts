import { expect, test } from 'vitest';

import { toSpeed, toTemperature } from './units';

test('temperature conversion rounds to whole degrees', () => {
  expect(toTemperature(-3.4, 'metric')).toBe(-3);
  expect(toTemperature(0, 'imperial')).toBe(32);
  expect(toTemperature(37, 'imperial')).toBe(99);
});

test('speed conversion', () => {
  expect(toSpeed(10, 'metric')).toBe(10);
  expect(toSpeed(100, 'imperial')).toBe(62);
});
