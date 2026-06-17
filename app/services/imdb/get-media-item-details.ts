import { GetTitleResponse } from "@services/imdb/types.js";
import { IMDB_GRAPHQL_URL } from "@services/imdb/urls";
import {
  MediaItem,
  MediaItemPerson,
  MediaTypeMovie,
  MediaTypeTv,
  MoreLikeThis,
} from "@domain";
import { appFetch } from "@utils/api-client.js";
import { NoItemsFoundError } from "@utils/errors.js";
import { formatNumber, formatSeconds, getImageUrl } from "@utils/format.js";


const GRAPHQL_QUERY = `query GetTitle($id: ID!) {
  title(id: $id) {
    id
    titleText { text }
    titleType { text id }
    releaseYear { year }
    runtime { seconds }
    ratingsSummary { aggregateRating voteCount }
    genres { genres { text id } }
    plot { plotText { plainText } language { id } }
    primaryImage { url width height caption { plainText } }
    certificate { rating country { text } }
    meterRanking {
      currentRank
      rankChange { changeDirection difference }
    }
    cast: credits(first: 15, filter: { categories: ["actor", "actress"] }) {
      edges {
        node {
          name {
            nameText { text }
            id
            primaryImage { url caption { plainText } }
          }
        }
      }
    }
    moreLikeThisTitles(first: 5) {
      edges {
        node {
          id
          titleText { text }
          releaseYear { year }
          ratingsSummary { aggregateRating }
          primaryImage { url }
          titleType { text id }
        }
      }
    }
    isAdult
  }
}`;

/**
 * Fetches full title details from the IMDb GraphQL API.
 * @param imdbId - IMDb title ID (e.g. "tt0944947")
 * @throws {NoItemsFoundError} if the title does not exist on IMDb
 */
export async function getImdbMediaItemDetails(
  imdbId: string,
): Promise<MediaItem> {
  const response = await appFetch<GetTitleResponse>(IMDB_GRAPHQL_URL, {
    method: "POST",
    body: {
      query: GRAPHQL_QUERY,
      operationName: "GetTitle",
      variables: { id: imdbId },
    },
    mimicHeaders: true,
  });

  const title = response.data.title;
  if (!title) {
    throw new NoItemsFoundError();
  }

  const typeId = title.titleType.id;
  const mediaType =
    typeId === "tvSeries"
      ? MediaTypeTv
      : typeId === "movie"
        ? MediaTypeMovie
        : "";

  const cast: MediaItemPerson[] = title.cast.edges.map((edge) => ({
    name: edge.node.name.nameText.text,
    id: edge.node.name.id,
    photoUrl: getImageUrl(edge.node.name.primaryImage?.url ?? "", 300),
  }));

  const moreLikeThis: MoreLikeThis[] = title.moreLikeThisTitles.edges.map(
    ({ node }) => {
      const nodeTypeId = node.titleType.id;
      return {
        id: node.id,
        title: node.titleText.text,
        mediaType:
          nodeTypeId === "tvSeries"
            ? MediaTypeTv
            : nodeTypeId === "movie"
              ? MediaTypeMovie
              : "",
        poster: getImageUrl(node.primaryImage?.url ?? "", 300),
      };
    },
  );

  return {
    id: title.id,
    title: title.titleText.text,
    mediaType,
    artwork: { poster: title.primaryImage?.url ?? "", backdrop: "" },
    genres: title.genres.genres.map((g) => g.text),
    voteCount: formatNumber(title.ratingsSummary.voteCount),
    rating: title.ratingsSummary.aggregateRating,
    rank: title.meterRanking?.currentRank,
    plot: title.plot?.plotText?.plainText,
    changeDirection: title.meterRanking?.rankChange?.changeDirection,
    difference: title.meterRanking?.rankChange?.difference,
    certificate: title.certificate?.rating,
    releaseYear: title.releaseYear?.year,
    runTime: title.runtime ? formatSeconds(title.runtime.seconds) : undefined,
    cast,
    moreLikeThis,
  };
}
