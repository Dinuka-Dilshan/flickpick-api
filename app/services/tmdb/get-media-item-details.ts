import { getTvSeasonsInfo } from "@services/tmdb/get-tv-seasons-info";
import { MediaItem } from "@domain";
import { FindResponse } from "@services/tmdb/types";
import { TMDB_URL } from "@services/tmdb/urls";
import { appFetch } from "@utils/api-client";
import { NoItemsFoundError } from "@utils/errors";

/**
 * Fetches media item details from TMDB using an IMDb ID via the /find endpoint.
 * For TV series, also fetches the season list.
 * @param imdbId - IMDb title ID used to look up the item in TMDB
 * @param mediaType - "movie" or "tv"
 * @throws {NoItemsFoundError} if TMDB returns no matching results
 * @throws {Error} if mediaType is not "movie" or "tv"
 */
export async function getTmdbMediaItemDetails(
  imdbId: string,
  mediaType: string,
): Promise<MediaItem> {
  if (mediaType !== "movie" && mediaType !== "tv") {
    throw new Error("invalid media item type");
  }

  const response = await appFetch<FindResponse>(`${TMDB_URL}find/${imdbId}`, {
    useBearerToken: true,
    queryString: { external_source: "imdb_id", language: "en-US" },
  });

  if (mediaType === "movie") {
    if (response.movie_results.length === 0) {
      throw new NoItemsFoundError();
    }

    const item = response.movie_results[0];

    return {
      id: imdbId,
      title: item.title,
      mediaType: item.media_type,
      artwork: {
        poster: `https://image.tmdb.org/t/p/original${item.poster_path}`,
        backdrop: `https://image.tmdb.org/t/p/original${item.backdrop_path}`,
      },
      genres: [],
      voteCount: "",
      plot: item.overview,
      cast: [],
      moreLikeThis: [],
    };
  }

  if (response.tv_results.length === 0) {
    throw new NoItemsFoundError();
  }

  const item = response.tv_results[0];

  const seasons = await getTvSeasonsInfo(item.id);

  return {
    id: imdbId,
    title: item.name,
    mediaType: item.media_type,
    artwork: {
      poster: `https://image.tmdb.org/t/p/original${item.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/original${item.backdrop_path}`,
    },
    genres: [],
    voteCount: "",
    plot: item.overview,
    cast: [],
    moreLikeThis: [],
    seasons: seasons,
  };
}
