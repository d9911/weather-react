import { AnimeCard, useAnimeList } from '@/entities/anime';
import { useT } from '@/shared/i18n';
import { Button, ErrorState, Skeleton } from '@/shared/ui';
import s from './AnimeGrid.module.css';

const SKELETON_COUNT = 12;

export function AnimeGrid({ query }: { query: string }) {
  const t = useT();
  const { data, isPending, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useAnimeList(query);
  const items = data?.pages.flatMap((p) => p.items) ?? [];

  if (isError) return <ErrorState title={t('common.error')} retryLabel={t('common.retry')} onRetry={() => refetch()} />;

  return (
    <>
      <ul className={s.grid}>
        {isPending &&
          Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <li key={i}>
              <Skeleton style={{ aspectRatio: '3 / 5', borderRadius: 'var(--radius-lg)' }} />
            </li>
          ))}
        {items.map((anime) => (
          <li key={anime.id}>
            <AnimeCard anime={anime} episodesLabel={anime.episodes ? t('anime.episodes', { n: anime.episodes }) : undefined} />
          </li>
        ))}
      </ul>
      {!isPending && items.length === 0 && <p className={s.empty}>{t('anime.noResults')}</p>}
      {hasNextPage && (
        <div className={s.more}>
          <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {t('common.loadMore')}
          </Button>
        </div>
      )}
    </>
  );
}
