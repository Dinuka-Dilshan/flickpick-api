import { TvEpisodeInfo } from "@domain/tv";

export const MediaTypeMovie = "movie";
export const MediaTypeTv = "tv";

export type Artwork = {
  poster: string;
  backdrop: string;
};

export type MediaItemPerson = {
  name: string;
  id: string;
  photoUrl: string;
};

export type MoreLikeThis = {
  id: string;
  title: string;
  mediaType: string;
  poster: string;
};

export type MediaItem = {
  id: string;
  title: string;
  mediaType: string;
  artwork: Artwork;
  genres: string[];
  voteCount: string;
  rating?: number;
  rank?: number;
  plot?: string;
  changeDirection?: string;
  difference?: number;
  certificate?: string;
  releaseYear?: number;
  runTime?: string;
  cast: MediaItemPerson[];
  moreLikeThis: MoreLikeThis[];
  episodes?: TvEpisodeInfo[];
};
