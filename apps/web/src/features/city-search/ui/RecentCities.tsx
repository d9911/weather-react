import { recentCitiesStore, selectCity, selectedCityStore } from '@/entities/city';
import { useT } from '@/shared/i18n';
import s from './RecentCities.module.css';

export function RecentCities() {
  const t = useT();
  const recent = recentCitiesStore.use();
  const selected = selectedCityStore.use();
  if (recent.length < 2) return null;

  return (
    <nav aria-label={t('search.recent')} className={s.list}>
      {recent.map((city) => (
        <button
          key={city.id}
          type="button"
          className={s.chip}
          aria-pressed={city.id === selected.id}
          onClick={() => selectCity(city)}
        >
          {city.name}
        </button>
      ))}
    </nav>
  );
}
