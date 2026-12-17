import { createPersistentStore, oneOf } from './persistent-store';

export const THEMES = ['dark', 'light'] as const;
export type Theme = (typeof THEMES)[number];

export const UNIT_SYSTEMS = ['metric', 'imperial'] as const;
export type UnitSystem = (typeof UNIT_SYSTEMS)[number];

const prefersLight = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: light)').matches;

export const themeStore = createPersistentStore<Theme>('gc:theme', prefersLight ? 'light' : 'dark', oneOf(THEMES));
export const unitsStore = createPersistentStore<UnitSystem>('gc:units', 'metric', oneOf(UNIT_SYSTEMS));
