import { AnimeSearch, useAnimeQuery } from '@/features/search-anime';
import { useT } from '@/shared/i18n';
import { useBackdropMood, type Mood } from '@/shared/ui';
import { AnimeGrid } from '@/widgets/anime-grid';

import s from './AnimePage.module.scss';

const MOOD: Mood = ['#c084fc', '#f472b6', '#6366f1'];

export function AnimePage() {
  const t = useT();
  const query = useAnimeQuery();
  useBackdropMood(MOOD);
  return (
    <div className={s.page}>
      <header className={s.header}>
        <div>
          <title>{`${t('anime.title')} · Glasscast`}</title>
          <h1>{t('anime.title')}</h1>
          <p>{t('anime.subtitle')}</p>
        </div>
        <AnimeSearch className={s.search} />
      </header>
      <AnimeGrid query={query} />
    </div>
  );
}
