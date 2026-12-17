import { createPersistentStore } from '@/shared/lib';

import type { City } from './types';

/** How many recently viewed cities stay as quick chips. */
const RECENT_LIMIT = 5;

const DEFAULT_CITY: City = {
  id: 2643743,
  name: 'London',
  region: 'England',
  country: 'United Kingdom',
  lat: 51.50853,
  lon: -0.12574,
};

const isCity = (v: unknown): v is City => typeof v === 'object' && v !== null && typeof (v as City).lat === 'number' && typeof (v as City).name === 'string';

export const selectedCityStore = createPersistentStore<City>('gc:city', DEFAULT_CITY, isCity);
export const recentCitiesStore = createPersistentStore<City[]>('gc:recent-cities', [], (v): v is City[] => Array.isArray(v) && v.every(isCity));

export function selectCity(city: City) {
  selectedCityStore.set(city);
  recentCitiesStore.set((list) => [city, ...list.filter((c) => c.id !== city.id)].slice(0, RECENT_LIMIT));
}
