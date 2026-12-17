import type { UnitSystem } from './preferences';

export const toTemperature = (celsius: number, units: UnitSystem) => Math.round(units === 'imperial' ? (celsius * 9) / 5 + 32 : celsius);

export const toSpeed = (kmh: number, units: UnitSystem) => Math.round(units === 'imperial' ? kmh / 1.609 : kmh);
