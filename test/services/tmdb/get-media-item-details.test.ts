import { getTvSeasonsInfo } from "@app/services/tmdb/get-tv-seasons-info";
import { getTmdbMediaItemDetails } from "@services/tmdb/get-media-item-details";
import { appFetch } from "@utils/api-client";
import { NoItemsFoundError } from "@utils/errors";

jest.mock("@utils/api-client");
jest.mock("@services/tmdb/get-tv-seasons-info");

const mockAppFetch = jest.mocked(appFetch);
const mockGetTvSeasonsInfo = jest.mocked(getTvSeasonsInfo);

const movieFindFixture = {
  movie_results: [
    {
      title: "The Dark Knight",
      overview: "Batman faces the Joker.",
      poster_path: "/poster.jpg",
      backdrop_path: "/backdrop.jpg",
      media_type: "movie",
    },
  ],
  tv_results: [],
  person_results: [],
  tv_episode_results: [],
  tv_season_results: [],
};

const tvFindFixture = {
  movie_results: [],
  tv_results: [
    {
      id: 1399,
      name: "Game of Thrones",
      overview: "...",
      poster_path: "/got.jpg",
      backdrop_path: "/got-bg.jpg",
      media_type: "tv",
    },
  ],
  person_results: [],
  tv_episode_results: [],
  tv_season_results: [],
};

const mockEpisodes = [
  {
    name: "Season 1",
    airDate: "2011-04-17",
    episodeCount: 10,
    seasonNumber: 1,
    poster: null,
  },
];

describe("getTmdbMediaItemDetails", () => {
  it("maps a movie result correctly", async () => {
    mockAppFetch.mockResolvedValueOnce(movieFindFixture);

    const result = await getTmdbMediaItemDetails("tt0468569", "movie");

    expect(result.title).toBe("The Dark Knight");
    expect(result.mediaType).toBe("movie");
    expect(result.artwork.poster).toBe(
      "https://image.tmdb.org/t/p/original/poster.jpg",
    );
    expect(result.artwork.backdrop).toBe(
      "https://image.tmdb.org/t/p/original/backdrop.jpg",
    );
  });

  it("maps a TV result and fetches seasons", async () => {
    mockAppFetch.mockResolvedValueOnce(tvFindFixture);
    mockGetTvSeasonsInfo.mockResolvedValueOnce(mockEpisodes);

    const result = await getTmdbMediaItemDetails("tt0944947", "tv");

    expect(result.title).toBe("Game of Thrones");
    expect(result.mediaType).toBe("tv");
    expect(result.seasons).toEqual(mockEpisodes);
    expect(mockGetTvSeasonsInfo).toHaveBeenCalledWith(1399);
  });

  it("throws for invalid media type", async () => {
    await expect(getTmdbMediaItemDetails("tt0000000", "anime")).rejects.toThrow(
      "invalid media item type",
    );
  });

  it("throws NoItemsFoundError when movie_results is empty", async () => {
    mockAppFetch.mockResolvedValueOnce({
      ...movieFindFixture,
      movie_results: [],
    });

    await expect(
      getTmdbMediaItemDetails("tt0000000", "movie"),
    ).rejects.toBeInstanceOf(NoItemsFoundError);
  });

  it("throws NoItemsFoundError when tv_results is empty", async () => {
    mockAppFetch.mockResolvedValueOnce({ ...tvFindFixture, tv_results: [] });

    await expect(
      getTmdbMediaItemDetails("tt0000000", "tv"),
    ).rejects.toBeInstanceOf(NoItemsFoundError);
  });
});
