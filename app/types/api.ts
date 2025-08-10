interface Episode {
  number: number;
  title: string;
  poster: string;
}

export interface APIResponse {
  id: number;
  title_fa: string;
  title_en: string;
  year: number;
  imdb: number;
  rotten: number;
  metacritic: number;
  user_rating: number;
  poster: string;
  episodes: [Episode, Episode, Episode, Episode];
}
