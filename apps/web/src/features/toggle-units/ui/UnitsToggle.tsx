import { useT } from '@/shared/i18n';
import { unitsStore, type UnitSystem } from '@/shared/lib';
import { Segmented } from '@/shared/ui';

const OPTIONS = [
  { value: 'metric', label: '°C' },
  { value: 'imperial', label: '°F' },
] as const satisfies readonly { value: UnitSystem; label: string }[];

export function UnitsToggle() {
  const t = useT();
  return <Segmented label={t('pref.units')} value={unitsStore.use()} options={OPTIONS} onChange={unitsStore.set} />;
}
