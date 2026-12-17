import type { MessageKey } from '@/shared/i18n';
import type { IconName, Mood } from '@/shared/ui';

/** What the 3D sky draws. */
export type SkyKind = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';

type Condition = { label: MessageKey; sky: SkyKind; icon: { day: IconName; night: IconName } };

const c = (label: MessageKey, sky: SkyKind, day: IconName, night: IconName = day): Condition => ({
  label,
  sky,
  icon: { day, night },
});

/** WMO weather interpretation codes, as used by Open-Meteo. */
const CONDITIONS: Record<number, Condition> = {
  0: c('cond.clear', 'clear', 'sun', 'moon'),
  1: c('cond.mainlyClear', 'partly', 'cloudSun', 'cloudMoon'),
  2: c('cond.partlyCloudy', 'partly', 'cloudSun', 'cloudMoon'),
  3: c('cond.overcast', 'cloudy', 'cloud'),
  45: c('cond.fog', 'fog', 'fog'),
  48: c('cond.fog', 'fog', 'fog'),
  51: c('cond.drizzle', 'rain', 'drizzle'),
  53: c('cond.drizzle', 'rain', 'drizzle'),
  55: c('cond.drizzle', 'rain', 'drizzle'),
  56: c('cond.freezingDrizzle', 'rain', 'drizzle'),
  57: c('cond.freezingDrizzle', 'rain', 'drizzle'),
  61: c('cond.rain', 'rain', 'rain'),
  63: c('cond.rain', 'rain', 'rain'),
  65: c('cond.rain', 'rain', 'rain'),
  66: c('cond.freezingRain', 'rain', 'rain'),
  67: c('cond.freezingRain', 'rain', 'rain'),
  71: c('cond.snow', 'snow', 'snow'),
  73: c('cond.snow', 'snow', 'snow'),
  75: c('cond.snow', 'snow', 'snow'),
  77: c('cond.snowGrains', 'snow', 'snow'),
  80: c('cond.showers', 'rain', 'rain'),
  81: c('cond.showers', 'rain', 'rain'),
  82: c('cond.showers', 'rain', 'rain'),
  85: c('cond.snowShowers', 'snow', 'snow'),
  86: c('cond.snowShowers', 'snow', 'snow'),
  95: c('cond.thunder', 'storm', 'thunder'),
  96: c('cond.thunderHail', 'storm', 'thunder'),
  99: c('cond.thunderHail', 'storm', 'thunder'),
};

const FALLBACK = CONDITIONS[3]!;

export function describeWeather(code: number, isDay = true) {
  const cond = CONDITIONS[code] ?? FALLBACK;
  return { label: cond.label, sky: cond.sky, icon: isDay ? cond.icon.day : cond.icon.night };
}

/** Background colors behind the glass for each sky. */
const MOODS = {
  clear: { day: ['#f59e0b', '#fb7185', '#38bdf8'], night: ['#4338ca', '#1e3a8a', '#9333ea'] },
  partly: { day: ['#38bdf8', '#f59e0b', '#818cf8'], night: ['#3730a3', '#0f766e', '#6d28d9'] },
  cloudy: { day: ['#64748b', '#38bdf8', '#a5b4fc'], night: ['#334155', '#1e3a8a', '#475569'] },
  fog: { day: ['#94a3b8', '#cbd5e1', '#64748b'], night: ['#475569', '#334155', '#64748b'] },
  rain: { day: ['#0ea5e9', '#1d4ed8', '#14b8a6'], night: ['#1e3a8a', '#0e7490', '#312e81'] },
  snow: { day: ['#7dd3fc', '#a5b4fc', '#e0f2fe'], night: ['#1e40af', '#6366f1', '#64748b'] },
  storm: { day: ['#7c3aed', '#1e1b4b', '#f59e0b'], night: ['#5b21b6', '#111827', '#b45309'] },
} as const satisfies Record<SkyKind, { day: Mood; night: Mood }>;

export const weatherMood = (sky: SkyKind, isDay: boolean): Mood => MOODS[sky][isDay ? 'day' : 'night'];
