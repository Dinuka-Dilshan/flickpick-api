import { TvSeasonInfo } from "@app/types/tv";
import { TMDB_URL } from "@services/tmdb/urls";
import { appFetch } from "@utils/api-client";
import { TvSeriesResponse, TvSeriesResponseWithFullEpisodeInfo } from "./types";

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

  const appendToResponse = response.seasons
    .map((season) => `season/${season.season_number}`)
    .join(",");

  const responseWithEpisodeInfo =
    await appFetch<TvSeriesResponseWithFullEpisodeInfo>(
      `${TMDB_URL}tv/${seriesId}`,
      {
        useBearerToken: true,
        queryString: {
          language: "en-US",
          append_to_response: appendToResponse,
        },
      },
    );

  const seasonInfo: TvSeasonInfo[] = [];

  Object.entries(responseWithEpisodeInfo).forEach(([key, info]) => {
    if (key.startsWith("season/")) {
      seasonInfo.push({
        episodeCount: info.episodes.length,
        episodes: info.episodes.map((episode) => ({
          episodeNumber: episode.episode_number,
          name: episode.name,
          overview: episode.overview,
          poster: episode.still_path
            ? `https://image.tmdb.org/t/p/original${episode.still_path}`
            : null,
        })),
        name: info.name,
        poster: info.poster_path
          ? `https://image.tmdb.org/t/p/original${info.poster_path}`
          : null,
        seasonNumber: info.season_number,
      });
    }
  });

  return seasonInfo;
}
