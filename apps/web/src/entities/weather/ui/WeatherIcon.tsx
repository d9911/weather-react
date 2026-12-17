import { Icon } from '@/shared/ui';
import { describeWeather } from '../model/conditions';

export function WeatherIcon({ code, isDay = true, size }: { code: number; isDay?: boolean; size?: number }) {
  return <Icon name={describeWeather(code, isDay).icon} size={size} />;
}
