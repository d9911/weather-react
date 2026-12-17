import { expect, test } from 'vitest';

import { translate } from './i18n';

test('interpolates variables', () => {
  expect(translate('ru', 'todos.left', { n: 3 })).toBe('Осталось: 3');
  expect(translate('ko', 'anime.episodes', { n: 12 })).toBe('12화');
});
