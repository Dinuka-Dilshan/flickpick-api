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

export type TvSeriesResponseWithFullEpisodeInfo = {
  [key: string]: {
    episodes: Array<{
      air_date: string;
      episode_number: number;
      episode_type: string;
      id: number;
      name: string;
      overview: string;
      production_code: string;
      runtime: number | null;
      season_number: number;
      show_id: number;
      still_path: string | null;
      vote_average: number;
      vote_count: number;
    }>;
    name: string;
    networks: Array<{
      id: number;
      logo_path: string;
      name: string;
      origin_country: string;
    }>;
    overview: string;
    poster_path: string;
    season_number: number;
  };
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
