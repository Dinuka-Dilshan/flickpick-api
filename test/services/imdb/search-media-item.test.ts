import { searchMediaItem } from "@services/imdb/search-media-item";
import { appFetch } from "@utils/api-client";

jest.mock("@utils/api-client");
const mockAppFetch = jest.mocked(appFetch);

const searchFixture = {
  d: [
    {
      id: "tt1234567",
      l: "Breaking Bad",
      q: "TV series",
      qid: "tvSeries",
      s: "Bryan Cranston",
      rank: 1,
      i: {
        imageUrl: "https://m.media-amazon.com/images/bb@._V1_SX300.jpg",
        height: 400,
        width: 300,
      },
    },
    {
      id: "tt9876543",
      l: "Bad Boys",
      q: "Movie",
      qid: "movie",
      s: "Will Smith",
      rank: 5,
    },
    {
      id: "nm0000001",
      l: "Bryan Cranston",
      q: "Name",
      qid: "name",
      s: "Actor",
      rank: 2,
    },
  ],
  q: "bad",
  v: 1,
};

describe("searchMediaItem", () => {
  it("returns only movies and TV series", async () => {
    mockAppFetch.mockResolvedValueOnce(searchFixture);

    const results = await searchMediaItem("bad");

    expect(results).toHaveLength(2);
    expect(
      results.every((r) => r.mediaType === "movie" || r.mediaType === "tv"),
    ).toBe(true);
  });

  it("maps tvSeries to mediaType tv", async () => {
    mockAppFetch.mockResolvedValueOnce(searchFixture);

    const results = await searchMediaItem("bad");
    const tvResult = results.find((r) => r.id === "tt1234567");

    expect(tvResult?.mediaType).toBe("tv");
    expect(tvResult?.title).toBe("Breaking Bad");
  });

  it("maps movie to mediaType movie", async () => {
    mockAppFetch.mockResolvedValueOnce(searchFixture);

    const results = await searchMediaItem("bad");
    const movieResult = results.find((r) => r.id === "tt9876543");

    expect(movieResult?.mediaType).toBe("movie");
  });

  it("returns empty array when no relevant results", async () => {
    mockAppFetch.mockResolvedValueOnce({
      d: [
        {
          id: "nm0000001",
          l: "Someone",
          q: "Name",
          qid: "name",
          s: "Actor",
          rank: 1,
        },
      ],
      q: "someone",
      v: 1,
    });

    const results = await searchMediaItem("someone");

    expect(results).toHaveLength(0);
  });
});
