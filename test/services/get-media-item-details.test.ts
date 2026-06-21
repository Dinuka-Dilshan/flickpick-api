import { getMediaItemDetails } from "@services/get-media-item-details";
import { getImdbMediaItemDetails } from "@services/imdb/get-media-item-details";
import { getTmdbMediaItemDetails } from "@services/tmdb/get-media-item-details";

jest.mock("@services/imdb/get-media-item-details");
jest.mock("@services/tmdb/get-media-item-details");

const mockGetImdbDetails = jest.mocked(getImdbMediaItemDetails);
const mockGetTmdbDetails = jest.mocked(getTmdbMediaItemDetails);

const makeImdbResult = () => ({
  id: "tt1234567",
  title: "Breaking Bad",
  mediaType: "tv",
  artwork: { poster: "https://example.com/poster.jpg", backdrop: "" },
  genres: ["Drama"],
  voteCount: "2M",
  cast: [],
  moreLikeThis: [],
});

const makeTmdbResult = () => ({
  ...makeImdbResult(),
  artwork: {
    poster: "https://tmdb.com/poster.jpg",
    backdrop: "https://tmdb.com/backdrop.jpg",
  },
  seasons: [
    {
      name: "Season 1",
      airDate: "2008-01-20",
      episodeCount: 7,
      seasonNumber: 1,
      poster: null,
    },
  ],
});

describe("getMediaItemDetails", () => {
  it("merges backdrop and seasons from TMDB into IMDb result", async () => {
    mockGetImdbDetails.mockResolvedValueOnce(makeImdbResult());
    mockGetTmdbDetails.mockResolvedValueOnce(makeTmdbResult());

    const result = await getMediaItemDetails("tt1234567", "tv");

    expect(result.title).toBe("Breaking Bad");
    expect(result.artwork.backdrop).toBe("https://tmdb.com/backdrop.jpg");
    expect(result.seasons).toEqual(makeTmdbResult().seasons);
  });

  it("throws when IMDb fetch fails", async () => {
    mockGetImdbDetails.mockRejectedValueOnce(new Error("IMDb down"));
    mockGetTmdbDetails.mockResolvedValueOnce(makeTmdbResult());

    await expect(getMediaItemDetails("tt1234567", "tv")).rejects.toThrow();
  });

  it("returns result without backdrop when TMDB fetch fails", async () => {
    mockGetImdbDetails.mockResolvedValueOnce(makeImdbResult());
    mockGetTmdbDetails.mockRejectedValueOnce(new Error("TMDB down"));

    const result = await getMediaItemDetails("tt1234567", "tv");

    expect(result.title).toBe("Breaking Bad");
    expect(result.artwork.backdrop).toBe("");
    expect(result.seasons).toBeUndefined();
  });
});
