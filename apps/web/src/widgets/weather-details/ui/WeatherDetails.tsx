import { formatClock, uvLevel, type Forecast } from '@/entities/weather';
import { useLocale, useT, type MessageKey } from '@/shared/i18n';
import { toSpeed, unitsStore } from '@/shared/lib';
import { GlassCard, Icon, type IconName } from '@/shared/ui';

import s from './WeatherDetails.module.scss';

type Tile = {
  icon: IconName;
  label: MessageKey;
  value: string;
  unit?: string;
  note?: string;
  arrow?: number;
  compact?: boolean;
};

export function WeatherDetails({ forecast }: { forecast: Forecast }) {
  const t = useT();
  const locale = useLocale();
  const units = unitsStore.use();
  const { current } = forecast;
  const today = forecast.daily[0];

  const tiles: Tile[] = [
    { icon: 'droplet', label: 'weather.humidity', value: String(current.humidity), unit: '%' },
    {
      icon: 'wind',
      label: 'weather.wind',
      value: String(toSpeed(current.windSpeed, units)),
      unit: t(units === 'metric' ? 'unit.kmh' : 'unit.mph'),
      // Meteorological direction is where wind comes FROM: the arrow points where it blows.
      arrow: current.windDirection + 180,
    },
    { icon: 'gauge', label: 'weather.pressure', value: String(Math.round(current.pressure)), unit: t('unit.hpa') },
    { icon: 'cloud', label: 'weather.cloud', value: String(current.cloudCover), unit: '%' },
  ];
  if (today) {
    tiles.push(
      { icon: 'sun', label: 'weather.uv', value: today.uvIndex.toFixed(1), note: t(uvLevel(today.uvIndex)) },
      {
        icon: 'sunrise',
        label: 'weather.sunrise',
        value: formatClock(today.sunrise, locale),
        compact: true,
        note: `${t('weather.sunset')} ${formatClock(today.sunset, locale)}`,
      },
    );
  }

  return (
    <ul className={s.grid}>
      {tiles.map((tile) => (
        <li key={tile.label}>
          <GlassCard className={s.tile}>
            <span className={s.label}>
              <Icon name={tile.icon} size={16} />
              {t(tile.label)}
            </span>
            <span className={tile.compact ? `${s.value} ${s.compact}` : s.value}>
              {tile.value}
              {tile.unit && <small className={s.unit}>{tile.unit}</small>}
              {tile.arrow !== undefined && <Icon name='navigation' size={18} style={{ rotate: `${tile.arrow}deg` }} className={s.arrow} />}
            </span>
            {tile.note && <span className={s.note}>{tile.note}</span>}
          </GlassCard>
        </li>
      ))}
    </ul>
  );
}
