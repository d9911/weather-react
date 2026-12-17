import type { UnitSystem } from './preferences';

export const toTemperature = (celsius: number, units: UnitSystem) =>
  Math.round(units === 'imperial' ? (celsius * 9) / 5 + 32 : celsius);

/** km/h in, km/h or mph out. */
export const toSpeed = (kmh: number, units: UnitSystem) => Math.round(units === 'imperial' ? kmh / 1.609 : kmh);
