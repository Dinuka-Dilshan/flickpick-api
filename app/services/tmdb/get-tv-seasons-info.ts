import { TMDB_URL } from "@services/tmdb/urls";
import { appFetch } from "@utils/api-client";
import { TvSeriesResponse } from "./types";
import { TvSeasonInfo } from "@app/types/tv";

/**
 * Fetches the season list for a TV series from TMDB.
 * @param seriesId - TMDB series ID (not the IMDb ID)
 */
export async function getTvSeasonsInfo(
  seriesId: number,
): Promise<TvSeasonInfo[]> {
  const response = await appFetch<TvSeriesResponse>(
    `${TMDB_URL}tv/${seriesId}`,
    {
      useBearerToken: true,
      queryString: { language: "en-US" },
    },
  );

  return response.seasons.map((season) => ({
    name: season.name,
    airDate: season.air_date,
    episodeCount: season.episode_count,
    seasonNumber: season.season_number,
    poster: season.poster_path
      ? `https://image.tmdb.org/t/p/original${season.poster_path}`
      : null,
  }));
}
