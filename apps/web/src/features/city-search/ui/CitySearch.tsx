import { useId, useState, type KeyboardEvent } from 'react';
import { MIN_QUERY_LENGTH, selectCity, useCitySearch, type City } from '@/entities/city';
import { useLocale, useT } from '@/shared/i18n';
import { useDebouncedValue } from '@/shared/lib';
import { Icon } from '@/shared/ui';
import s from './CitySearch.module.css';

/** Pause after typing before asking the API, ms. */
const SEARCH_DEBOUNCE_MS = 250;

/** Accessible combobox (WAI-ARIA 1.2 pattern) over Open-Meteo geocoding. */
export function CitySearch() {
  const t = useT();
  const locale = useLocale();
  const listId = useId();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const debounced = useDebouncedValue(query, SEARCH_DEBOUNCE_MS);
  const { data: cities = [], isFetching } = useCitySearch(debounced, locale);

  const showList = open && debounced.trim().length >= MIN_QUERY_LENGTH;

  const choose = (city: City) => {
    selectCity(city);
    setQuery('');
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (cities.length ? (i + step + cities.length) % cities.length : 0));
    } else if (e.key === 'Enter' && showList && cities[active]) {
      e.preventDefault();
      choose(cities[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className={s.root}>
      <Icon name="search" className={s.icon} />
      <input
        className={s.input}
        role="combobox"
        aria-label={t('search.label')}
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && cities[active] ? `${listId}-${active}` : undefined}
        aria-busy={isFetching}
        placeholder={t('search.placeholder')}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        autoComplete="off"
        spellCheck={false}
      />
      {showList && (
        <ul id={listId} role="listbox" className={s.list}>
          {cities.length === 0 && !isFetching && <li className={s.empty}>{t('search.empty')}</li>}
          {cities.map((city, i) => (
            <li
              key={city.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={s.option}
              // mousedown fires before the input blur closes the list
              onMouseDown={(e) => {
                e.preventDefault();
                choose(city);
              }}
              onMouseEnter={() => setActive(i)}
            >
              <span>{city.name}</span>
              <small>{[city.region, city.country].filter(Boolean).join(', ')}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
