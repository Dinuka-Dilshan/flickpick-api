import { getTvSeasonsInfo } from "@app/services/tmdb/get-tv-seasons-info";
import { appFetch } from "@utils/api-client";

jest.mock("@utils/api-client");
const mockAppFetch = jest.mocked(appFetch);

const seriesFixture = {
  seasons: [
    {
      air_date: "2011-04-17",
      episode_count: 10,
      id: 3624,
      name: "Season 1",
      overview: "...",
      poster_path: "/poster1.jpg",
      season_number: 1,
      vote_average: 8.3,
    },
    {
      air_date: "2012-04-01",
      episode_count: 10,
      id: 3625,
      name: "Season 2",
      overview: "...",
      poster_path: null,
      season_number: 2,
      vote_average: 8.2,
    },
  ],
};

describe("getTvSeasonsInfo", () => {
  it("maps seasons to TvSeasonInfo list", async () => {
    mockAppFetch.mockResolvedValueOnce(seriesFixture);

    const result = await getTvSeasonsInfo(1399);

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      name: "Season 1",
      airDate: "2011-04-17",
      episodeCount: 10,
      seasonNumber: 1,
      poster: "https://image.tmdb.org/t/p/original/poster1.jpg",
    });
  });

  it("returns null poster when poster_path is null", async () => {
    mockAppFetch.mockResolvedValueOnce(seriesFixture);

    const result = await getTvSeasonsInfo(1399);

    expect(result[1].poster).toBeNull();
  });
});
