import { getImdbMediaItemDetails } from "@services/imdb/get-media-item-details";
import { appFetch } from "@utils/api-client";
import { NoItemsFoundError } from "@utils/errors";

jest.mock("@utils/api-client");
const mockAppFetch = jest.mocked(appFetch);

const baseCast = {
  edges: [
    {
      node: {
        name: {
          id: "nm0005132",
          nameText: { text: "Christian Bale" },
          primaryImage: {
            url: "https://m.media-amazon.com/images/actor@._V1_SX300.jpg",
          },
        },
      },
    },
  ],
};

const baseTitle = {
  id: "tt0468569",
  titleText: { text: "The Dark Knight" },
  titleType: { text: "Movie", id: "movie" },
  primaryImage: {
    url: "https://m.media-amazon.com/images/poster@._V1_SX300.jpg",
  },
  genres: {
    genres: [
      { text: "Action", id: "action" },
      { text: "Crime", id: "crime" },
    ],
  },
  ratingsSummary: { aggregateRating: 9.0, voteCount: 2800000 },
  meterRanking: {
    currentRank: 3,
    rankChange: { changeDirection: "UP", difference: 1 },
  },
  plot: { plotText: { plainText: "Batman faces the Joker." } },
  certificate: { rating: "PG-13" },
  releaseYear: { year: 2008 },
  runtime: { seconds: 9120 },
  cast: baseCast,
  moreLikeThisTitles: { edges: [] },
};

describe("getImdbMediaItemDetails", () => {
  it("maps a movie response correctly", async () => {
    mockAppFetch.mockResolvedValueOnce({ data: { title: baseTitle } });

    const result = await getImdbMediaItemDetails("tt0468569");

    expect(result.id).toBe("tt0468569");
    expect(result.title).toBe("The Dark Knight");
    expect(result.mediaType).toBe("movie");
    expect(result.genres).toEqual(["Action", "Crime"]);
    expect(result.rating).toBe(9.0);
    expect(result.releaseYear).toBe(2008);
    expect(result.runTime).toBe("2h 32m");
    expect(result.certificate).toBe("PG-13");
    expect(result.rank).toBe(3);
    expect(result.plot).toBe("Batman faces the Joker.");
    expect(result.cast).toHaveLength(1);
    expect(result.cast[0].name).toBe("Christian Bale");
  });

  it("maps a TV series response correctly", async () => {
    const tvTitle = {
      ...baseTitle,
      titleType: { text: "TV Series", id: "tvSeries" },
    };
    mockAppFetch.mockResolvedValueOnce({ data: { title: tvTitle } });

    const result = await getImdbMediaItemDetails("tt0903747");

    expect(result.mediaType).toBe("tv");
  });

  it("throws NoItemsFoundError when title is null", async () => {
    mockAppFetch.mockResolvedValueOnce({ data: { title: null } });

    await expect(getImdbMediaItemDetails("tt9999999")).rejects.toBeInstanceOf(
      NoItemsFoundError,
    );
  });

  it("handles null optional fields without throwing", async () => {
    const sparseTitle = {
      ...baseTitle,
      primaryImage: null,
      meterRanking: null,
      plot: null,
      certificate: null,
      releaseYear: null,
      runtime: null,
    };
    mockAppFetch.mockResolvedValueOnce({ data: { title: sparseTitle } });

    const result = await getImdbMediaItemDetails("tt0468569");

    expect(result.artwork.poster).toBe("");
    expect(result.rank).toBeUndefined();
    expect(result.plot).toBeUndefined();
    expect(result.certificate).toBeUndefined();
    expect(result.releaseYear).toBeUndefined();
    expect(result.runTime).toBeUndefined();
  });
});
