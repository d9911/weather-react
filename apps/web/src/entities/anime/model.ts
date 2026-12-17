export type Anime = {
  id: number;
  url: string;
  title: string;
  image: string | null;
  color: string | null;
  score: number | null;
  episodes: number | null;
  year: number | null;
  genres: string[];
};

export type AnimePage = { hasNext: boolean; items: Anime[] };
