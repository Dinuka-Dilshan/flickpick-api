import { MediaItem } from "@domain";
import { getImdbMediaItemDetails } from "@services/imdb/get-media-item-details";
import { getTmdbMediaItemDetails } from "@services/tmdb/get-media-item-details.js";

/**
 * Fetches full media item details by combining IMDb (metadata, cast) and TMDB (backdrop, episodes).
 * IMDb is the primary source — if it fails, the function throws. TMDB failure is non-fatal.
 * @param imdbId - IMDb title ID (e.g. "tt0944947")
 * @param mediaType - "movie" or "tv"
 * @throws {Error} if the IMDb fetch fails
 */
export async function getMediaItemDetails(
  imdbId: string,
  mediaType: string,
): Promise<MediaItem> {
  const [imdbResult, tmdbResult] = await Promise.allSettled([
    getImdbMediaItemDetails(imdbId),
    getTmdbMediaItemDetails(imdbId, mediaType),
  ]);

  if (imdbResult.status === "rejected") {
    console.error("Failed to fetch details from IMDb:", imdbResult.reason);
    throw new Error("Failed to fetch media item details");
  }

  if (tmdbResult.status === "fulfilled") {
    //only get backdrop and seasons info from tmdb
    imdbResult.value.artwork.backdrop = tmdbResult.value.artwork.backdrop;
    imdbResult.value.seasons = tmdbResult.value.seasons;
  } else {
    console.error("Failed to fetch details from TMDb:", tmdbResult.reason);
  }

  return imdbResult.value;
}
