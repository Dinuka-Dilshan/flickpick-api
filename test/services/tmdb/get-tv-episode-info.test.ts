import { getTvSeasonsInfo } from "@app/services/tmdb/get-tv-seasons-info";
import { appFetch } from "@utils/api-client";

jest.mock("@utils/api-client");
const mockAppFetch = jest.mocked(appFetch);

const seriesFixture = {
  seasons: [
    {
      air_date: "2011-04-17",
      episode_count: 2,
      id: 3624,
      name: "Season 1",
      overview: "...",
      poster_path: "/poster1.jpg",
      season_number: 1,
      vote_average: 8.3,
    },
    {
      air_date: "2012-04-01",
      episode_count: 1,
      id: 3625,
      name: "Season 2",
      overview: "...",
      poster_path: null,
      season_number: 2,
      vote_average: 8.2,
    },
  ],
};

const episodeInfoFixture = {
  "season/1": {
    episodes: [
      {
        air_date: "2011-04-17",
        episode_number: 1,
        episode_type: "standard",
        id: 63056,
        name: "Winter is Coming",
        overview: "Pilot episode.",
        production_code: "",
        runtime: 61,
        season_number: 1,
        show_id: 1399,
        still_path: "/still1.jpg",
        vote_average: 8.0,
        vote_count: 100,
      },
      {
        air_date: "2011-04-24",
        episode_number: 2,
        episode_type: "standard",
        id: 63057,
        name: "The Kingsroad",
        overview: "Second episode.",
        production_code: "",
        runtime: 56,
        season_number: 1,
        show_id: 1399,
        still_path: null,
        vote_average: 7.8,
        vote_count: 90,
      },
    ],
    name: "Season 1",
    networks: [],
    overview: "...",
    poster_path: "/poster1.jpg",
    season_number: 1,
  },
  "season/2": {
    episodes: [
      {
        air_date: "2012-04-01",
        episode_number: 1,
        episode_type: "standard",
        id: 63058,
        name: "The North Remembers",
        overview: "Season 2 premiere.",
        production_code: "",
        runtime: 53,
        season_number: 2,
        show_id: 1399,
        still_path: null,
        vote_average: 8.1,
        vote_count: 95,
      },
    ],
    name: "Season 2",
    networks: [],
    overview: "...",
    poster_path: null,
    season_number: 2,
  },
};

describe("getTvSeasonsInfo", () => {
  it("maps seasons to TvSeasonInfo list with episodes", async () => {
    mockAppFetch
      .mockResolvedValueOnce(seriesFixture)
      .mockResolvedValueOnce(episodeInfoFixture);

    const result = await getTvSeasonsInfo(1399);

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      name: "Season 1",
      episodeCount: 2,
      seasonNumber: 1,
      poster: "https://image.tmdb.org/t/p/original/poster1.jpg",
      episodes: [
        {
          episodeNumber: 1,
          name: "Winter is Coming",
          overview: "Pilot episode.",
          poster: "https://image.tmdb.org/t/p/original/still1.jpg",
        },
        {
          episodeNumber: 2,
          name: "The Kingsroad",
          overview: "Second episode.",
          poster: null,
        },
      ],
    });
  });

  it("returns null poster when poster_path is null", async () => {
    mockAppFetch
      .mockResolvedValueOnce(seriesFixture)
      .mockResolvedValueOnce(episodeInfoFixture);

    const result = await getTvSeasonsInfo(1399);

    expect(result[1].poster).toBeNull();
  });

  it("returns null episode poster when still_path is null", async () => {
    mockAppFetch
      .mockResolvedValueOnce(seriesFixture)
      .mockResolvedValueOnce(episodeInfoFixture);

    const result = await getTvSeasonsInfo(1399);

    expect(result[0].episodes[1].poster).toBeNull();
  });
});
