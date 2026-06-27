export type TvSeasonInfo = {
  name: string;
  episodeCount: number;
  seasonNumber: number;
  poster: string | null;
  episodes: Array<{
    episodeNumber: number;
    poster: string | null
    name: string;
    overview: string;
  }>;
};
