import { lazy, Suspense } from 'react';

import { describeWeather, formatClock, formatLongDate, WeatherIcon, type Forecast, type SkyKind } from '@/entities/weather';
import { featureEnabled } from '@/shared/config';
import { useLocale, useT } from '@/shared/i18n';
import { toTemperature, unitsStore } from '@/shared/lib';
import { ErrorBoundary, GlassCard } from '@/shared/ui';

import s from './WeatherHero.module.scss';

import type { City } from '@/entities/city';

// three.js is ~250 kB gzipped: it loads after the numbers are on screen.
const SkyScene = lazy(() => import('./SkyScene'));

const webglAvailable = (() => {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
})();

const SKIES: readonly SkyKind[] = ['clear', 'partly', 'cloudy', 'fog', 'rain', 'snow', 'storm'];

function skyPreview(): { sky: SkyKind; isDay: boolean } | null {
  if (!featureEnabled('skyPreview')) return null;
  const params = new URLSearchParams(location.search);
  const sky = params.get('sky') as SkyKind | null;
  return sky && SKIES.includes(sky) ? { sky, isDay: !params.has('night') } : null;
}

export function WeatherHero({ city, forecast }: { city: City; forecast: Forecast }) {
  const t = useT();
  const locale = useLocale();
  const units = unitsStore.use();
  const { current, daily } = forecast;
  const today = daily[0];
  const weather = describeWeather(current.code, current.isDay);
  const deg = (c: number) => `${toTemperature(c, units)}°`;
  const fallbackIcon = (
    <div className={s.iconFallback}>
      <WeatherIcon code={current.code} isDay={current.isDay} size={160} decorative />
    </div>
  );

  return (
    <GlassCard tilt className={s.hero}>
      <div className={s.info}>
        <h1 className={s.place}>
          <strong>{city.name}</strong> <span>{[city.region, city.country].filter(Boolean).join(', ')}</span>
        </h1>
        <p className={s.date}>
          {formatLongDate(current.time, locale)} · {t('weather.localTime', { v: formatClock(current.time, locale) })}
        </p>
        <p className={s.temp}>
          <span aria-hidden>
            {toTemperature(current.temperature, units)}
            <span>°{units === 'metric' ? 'C' : 'F'}</span>
          </span>
          <span className='visually-hidden'>{deg(current.temperature)}</span>
        </p>
        <p className={s.condition}>{t(weather.label)}</p>
        <p className={s.sub}>
          {t('weather.feelsLike', { v: deg(current.feelsLike) })}
          {today && <span>{t('weather.highLow', { hi: deg(today.max), lo: deg(today.min) })}</span>}
        </p>
      </div>
      <div className={s.scene}>
        {featureEnabled('scene3d') && webglAvailable ? (
          <ErrorBoundary fallback={fallbackIcon}>
            <Suspense fallback={fallbackIcon}>
              <SkyScene {...(skyPreview() ?? { sky: weather.sky, isDay: current.isDay })} />
            </Suspense>
          </ErrorBoundary>
        ) : (
          fallbackIcon
        )}
      </div>
    </GlassCard>
  );
}
