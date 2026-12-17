import { formatHour, WeatherIcon, type Forecast } from '@/entities/weather';
import { useLocale, useT } from '@/shared/i18n';
import { toTemperature, unitsStore } from '@/shared/lib';
import { GlassCard, Icon } from '@/shared/ui';

import s from './HourlyForecast.module.scss';

/** Width of one hour column, px. The SVG curve uses the same grid. */
const COL = 64;
/** Curve height, px. */
const CURVE_H = 56;
/** Precipitation chance shown from this value, %. */
const RAIN_SHOW_FROM = 10;

function smoothPath(points: [number, number][]) {
  return points.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = points[i - 1]!;
    const mx = (px + x) / 2;
    return `${d} C${mx},${py} ${mx},${y} ${x},${y}`;
  }, '');
}

export function HourlyForecast({ hourly }: { hourly: Forecast['hourly'] }) {
  const t = useT();
  const locale = useLocale();
  const units = unitsStore.use();
  const temps = hourly.map((h) => h.temperature);
  const min = Math.min(...temps);
  const span = Math.max(...temps) - min || 1;
  const points = hourly.map((h, i): [number, number] => [i * COL + COL / 2, 8 + (1 - (h.temperature - min) / span) * (CURVE_H - 16)]);
  const line = smoothPath(points);
  const width = hourly.length * COL;

  return (
    <GlassCard heading={t('weather.hourly')}>
      <div className={s.scroller} tabIndex={0} role='group' aria-label={t('weather.hourly')}>
        <ol className={s.track} style={{ width }}>
          {hourly.map((h, i) => (
            <li key={h.time} className={s.hour} style={{ width: COL }}>
              <span className={s.label}>{i === 0 ? t('weather.now') : formatHour(h.time, locale)}</span>
              <WeatherIcon code={h.code} isDay={h.isDay} size={24} />
              <span className={s.temp}>{toTemperature(h.temperature, units)}°</span>
              <span className={s.rain} data-visible={h.precipitationProbability >= RAIN_SHOW_FROM}>
                <Icon name='droplet' size={12} />
                <span className='visually-hidden'>{t('weather.precipChance')}</span>
                {h.precipitationProbability}%
              </span>
            </li>
          ))}
        </ol>
        <svg className={s.curve} width={width} height={CURVE_H} viewBox={`0 0 ${width} ${CURVE_H}`} aria-hidden>
          <defs>
            <linearGradient id='hourly-fill' x1='0' x2='0' y1='0' y2='1'>
              <stop offset='0' stopColor='currentColor' stopOpacity='0.28' />
              <stop offset='1' stopColor='currentColor' stopOpacity='0' />
            </linearGradient>
          </defs>
          <path d={`${line} L${width - COL / 2},${CURVE_H} L${COL / 2},${CURVE_H} Z`} fill='url(#hourly-fill)' />
          <path d={line} fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
          {points[0] && <circle cx={points[0][0]} cy={points[0][1]} r='4.5' fill='currentColor' />}
        </svg>
      </div>
    </GlassCard>
  );
}
