import { formatWeekday, WeatherIcon, type Forecast } from '@/entities/weather';
import { useLocale, useT } from '@/shared/i18n';
import { toTemperature, unitsStore } from '@/shared/lib';
import { GlassCard } from '@/shared/ui';

import s from './DailyForecast.module.scss';

/** Temperature → color stop on the range bar, °C. */
const tempColor = (c: number) => (c <= -10 ? '#93c5fd' : c <= 0 ? '#7dd3fc' : c <= 10 ? '#5eead4' : c <= 20 ? '#fde047' : c <= 28 ? '#fb923c' : '#f87171');

export function DailyForecast({ daily, current }: { daily: Forecast['daily']; current: number }) {
  const t = useT();
  const locale = useLocale();
  const units = unitsStore.use();
  const weekMin = Math.min(...daily.map((d) => d.min));
  const weekMax = Math.max(...daily.map((d) => d.max));
  const pos = (c: number) => ((c - weekMin) / (weekMax - weekMin || 1)) * 100;

  return (
    <GlassCard heading={t('weather.daily')}>
      <ol className={s.list}>
        {daily.map((d, i) => (
          <li key={d.date} className={s.row}>
            <span className={s.day}>{i === 0 ? t('weather.today') : formatWeekday(d.date, locale)}</span>
            <span className={s.icon}>
              <WeatherIcon code={d.code} size={22} />
              {d.precipitationProbability >= 20 && (
                <small>
                  <span className='visually-hidden'>{t('weather.precipChance')}</span>
                  {d.precipitationProbability}%
                </small>
              )}
            </span>
            <span className={s.min}>
              <span className='visually-hidden'>{t('weather.min')}</span>
              {toTemperature(d.min, units)}°
            </span>
            <span className={s.bar} aria-hidden>
              <span
                className={s.fill}
                style={{
                  left: `${pos(d.min)}%`,
                  right: `${100 - pos(d.max)}%`,
                  background: `linear-gradient(90deg, ${tempColor(d.min)}, ${tempColor(d.max)})`,
                }}
              />
              {i === 0 && <span className={s.now} style={{ left: `${pos(Math.min(Math.max(current, d.min), d.max))}%` }} />}
            </span>
            <span className={s.max}>
              <span className='visually-hidden'>{t('weather.max')}</span>
              {toTemperature(d.max, units)}°
            </span>
          </li>
        ))}
      </ol>
    </GlassCard>
  );
}
