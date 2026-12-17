import { expect, test } from 'vitest';

import { describeWeather } from './conditions';

test('day and night icons differ for clear sky', () => {
  expect(describeWeather(0, true)).toMatchObject({ icon: 'sun', sky: 'clear' });
  expect(describeWeather(0, false).icon).toBe('moon');
});

test('unknown codes fall back to overcast', () => {
  expect(describeWeather(1234).label).toBe('cond.overcast');
});
