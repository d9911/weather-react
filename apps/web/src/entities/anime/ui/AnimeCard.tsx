import { useT } from '@/shared/i18n';
import { Icon } from '@/shared/ui';

import s from './AnimeCard.module.scss';

import type { Anime } from '../model';

export function AnimeCard({ anime, episodesLabel }: { anime: Anime; episodesLabel?: string }) {
  const t = useT();
  return (
    <a className={s.card} href={anime.url} target='_blank' rel='noreferrer'>
      <div className={s.cover} style={{ background: anime.color ?? undefined }}>
        {anime.image && <img src={anime.image} alt='' loading='lazy' decoding='async' />}
        {anime.score !== null && (
          <span className={s.score}>
            <Icon name='star' size={14} label={t('anime.score')} />
            {anime.score.toFixed(1)}
          </span>
        )}
      </div>
      <div className={s.body}>
        <h3 className={s.title}>
          {anime.title}
          <span className='visually-hidden'> ({t('common.newTab')})</span>
        </h3>
        <p className={s.meta}>{[anime.year, episodesLabel].filter(Boolean).join(' · ')}</p>
        <ul className={s.genres}>
          {anime.genres.slice(0, 3).map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </div>
    </a>
  );
}
