import { getImdbMediaItemDetails } from "@services/imdb/get-media-item-details";
import { getTmdbMediaItemDetails } from "@services/tmdb/get-media-item-details.js";
import { MediaItem } from "@domain";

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

  let mediaItem: MediaItem = {
    id: "",
    title: "",
    mediaType: "",
    artwork: { poster: "", backdrop: "" },
    genres: [],
    voteCount: "",
    cast: [],
    moreLikeThis: [],
  };

  if (imdbResult.status === "fulfilled") {
    mediaItem = imdbResult.value;
  } else {
    console.error("Failed to fetch details from IMDb:", imdbResult.reason);
    throw new Error("Failed to fetch media item details");
  }

  if (tmdbResult.status === "fulfilled") {
    //only get backdrop and episodes info from tmdb
    mediaItem.artwork.backdrop = tmdbResult.value.artwork.backdrop;
    mediaItem.episodes = tmdbResult.value.episodes;
  } else {
    console.error("Failed to fetch details from TMDb:", tmdbResult.reason);
  }

  return mediaItem;
}
