import { useT } from '@/shared/i18n';
import { Icon } from '@/shared/ui';

import { describeWeather } from '../model/conditions';

type Props = { code: number; isDay?: boolean; size?: number; decorative?: boolean };

export function WeatherIcon({ code, isDay = true, size, decorative }: Props) {
  const t = useT();
  const weather = describeWeather(code, isDay);
  return <Icon name={weather.icon} size={size} label={decorative ? undefined : t(weather.label)} />;
}
