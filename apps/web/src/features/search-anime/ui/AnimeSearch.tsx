import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useT } from '@/shared/i18n';
import { useDebouncedValue } from '@/shared/lib';
import { Icon } from '@/shared/ui';
import s from './AnimeSearch.module.css';

const SEARCH_DEBOUNCE_MS = 400;

/** Keeps the query in the URL (?q=), so a search can be shared as a link. */
export function useAnimeQuery() {
  const [params] = useSearchParams();
  return params.get('q') ?? '';
}

export function AnimeSearch() {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const [value, setValue] = useState(params.get('q') ?? '');
  const debounced = useDebouncedValue(value.trim(), SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    setParams(debounced ? { q: debounced } : {}, { replace: true });
  }, [debounced, setParams]);

  return (
    <label className={s.root}>
      <Icon name="search" className={s.icon} />
      <input
        type="search"
        className={s.input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t('anime.search')}
        aria-label={t('anime.search')}
      />
    </label>
  );
}
