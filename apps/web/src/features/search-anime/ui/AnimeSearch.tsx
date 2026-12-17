import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

import { useT } from '@/shared/i18n';
import { useDebouncedValue } from '@/shared/lib';
import { SearchInput } from '@/shared/ui';

const SEARCH_DEBOUNCE_MS = 400;

export function useAnimeQuery() {
  const [params] = useSearchParams();
  return params.get('q') ?? '';
}

export function AnimeSearch({ className }: { className?: string }) {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const [value, setValue] = useState(params.get('q') ?? '');
  const debounced = useDebouncedValue(value.trim(), SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    setParams(debounced ? { q: debounced } : {}, { replace: true });
  }, [debounced, setParams]);

  return (
    <SearchInput
      rootClassName={className}
      type='search'
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={t('anime.search')}
      aria-label={t('anime.search')}
    />
  );
}
