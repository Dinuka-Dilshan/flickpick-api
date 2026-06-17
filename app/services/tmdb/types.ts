export type FindResponse = {
  movie_results: MovieResult[];
  person_results: unknown[];
  tv_results: TVResult[];
  tv_episode_results: unknown[];
  tv_season_results: unknown[];
};

type MovieResult = {
  backdrop_path: string;
  title: string;
  overview: string;
  poster_path: string;
  media_type: string;
};

type TVResult = {
  backdrop_path: string;
  name: string;
  overview: string;
  poster_path: string;
  media_type: string;
  id: number;
};

export type TvSeriesResponse = {
  seasons: TvSeasonResult[];
};

type TvSeasonResult = {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
  vote_average: number;
};

