import { Icon } from '@/shared/ui';
import type { Anime } from '../model';
import s from './AnimeCard.module.css';

export function AnimeCard({ anime, episodesLabel }: { anime: Anime; episodesLabel?: string }) {
  return (
    <a className={s.card} href={anime.url} target="_blank" rel="noreferrer">
      <div className={s.cover} style={{ background: anime.color ?? undefined }}>
        {anime.image && <img src={anime.image} alt="" loading="lazy" decoding="async" />}
        {anime.score !== null && (
          <span className={s.score}>
            <Icon name="star" size={14} />
            {anime.score.toFixed(1)}
          </span>
        )}
      </div>
      <div className={s.body}>
        <h3 className={s.title}>{anime.title}</h3>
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
