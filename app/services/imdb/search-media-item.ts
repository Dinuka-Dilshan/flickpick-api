import { ImdbSearchResponse } from "@services/imdb/types.js";
import { IMDB_SEARCH_URL } from "@services/imdb/urls";
import {
  MediaTypeMovie,
  MediaTypeTv,
  SearchMediaItemResult,
} from "@domain";
import { appFetch } from "@utils/api-client.js";
import { getImageUrl } from "@utils/format.js";


/**
 * Searches IMDb for movies and TV series matching the query.
 * Filters out non-movie/tvSeries results (e.g. people, episodes).
 * @param query - Search string (e.g. "breaking bad")
 */
export async function searchMediaItem(
  query: string,
): Promise<SearchMediaItemResult[]> {
  const url = `${IMDB_SEARCH_URL}${query[0]}/${query}.json`;

  const response = await appFetch<ImdbSearchResponse>(url);

  const results: SearchMediaItemResult[] = [];

  for (const item of response.d) {
    if (item.qid !== "tvSeries" && item.qid !== "movie") continue;

    results.push({
      id: item.id,
      title: item.l,
      mediaType: item.qid === "tvSeries" ? MediaTypeTv : MediaTypeMovie,
      poster: getImageUrl(item.i?.imageUrl ?? "", 300),
    });
  }

  return results;
}
