import { getMediaItemDetails } from "@services/get-media-item-details";
import { searchMediaItem } from "@services/imdb/search-media-item";
import { NoItemsFoundError } from "@utils/errors";
import app from "../app/app";

jest.mock("@services/get-media-item-details");
jest.mock("@services/imdb/search-media-item");

const mockGetMediaItemDetails = jest.mocked(getMediaItemDetails);
const mockSearchMediaItem = jest.mocked(searchMediaItem);

const mockMediaItem = {
  id: "tt1234567",
  title: "Breaking Bad",
  mediaType: "tv",
  artwork: {
    poster: "https://example.com/poster.jpg",
    backdrop: "https://example.com/backdrop.jpg",
  },
  genres: ["Drama", "Crime"],
  voteCount: "21K",
  cast: [],
  moreLikeThis: [],
};

const mockSearchResults = [
  {
    id: "tt1234567",
    title: "Breaking Bad",
    mediaType: "tv",
    poster: "https://example.com/poster.jpg",
  },
];

describe("GET /api/search", () => {
  it("returns results for a valid query", async () => {
    mockSearchMediaItem.mockResolvedValueOnce(mockSearchResults);

    const res = await app.request("/api/search?q=breaking+bad");
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({ data: mockSearchResults });
  });

  it("returns 400 when query param is missing", async () => {
    const res = await app.request("/api/search");
    expect(res.status).toBe(400);
  });

  it("returns 500 on service error", async () => {
    mockSearchMediaItem.mockRejectedValueOnce(new Error("upstream error"));
    const res = await app.request("/api/search?q=breaking+bad");
    expect(res.status).toBe(500);
  });
});

describe("GET /api/tv/:id", () => {
  it("returns media item for a valid id", async () => {
    mockGetMediaItemDetails.mockResolvedValueOnce(mockMediaItem);

    const res = await app.request("/api/tv/tt1234567");
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({ data: mockMediaItem });
    expect(mockGetMediaItemDetails).toHaveBeenCalledWith("tt1234567", "tv");
  });

  it("returns 404 when item is not found", async () => {
    mockGetMediaItemDetails.mockRejectedValueOnce(new NoItemsFoundError());
    const res = await app.request("/api/tv/tt0000000");
    expect(res.status).toBe(404);
  });

  it("returns 500 on service error", async () => {
    mockGetMediaItemDetails.mockRejectedValueOnce(new Error("upstream error"));
    const res = await app.request("/api/tv/tt1234567");
    expect(res.status).toBe(500);
  });
});

describe("GET /api/movie/:id", () => {
  it("returns media item for a valid id", async () => {
    mockGetMediaItemDetails.mockResolvedValueOnce({
      ...mockMediaItem,
      mediaType: "movie",
    });

    const res = await app.request("/api/movie/tt1234567");
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.data.mediaType).toBe("movie");
    expect(mockGetMediaItemDetails).toHaveBeenCalledWith("tt1234567", "movie");
  });

  it("returns 404 when item is not found", async () => {
    mockGetMediaItemDetails.mockRejectedValueOnce(new NoItemsFoundError());
    const res = await app.request("/api/movie/tt0000000");
    expect(res.status).toBe(404);
  });

  it("returns 500 on service error", async () => {
    mockGetMediaItemDetails.mockRejectedValueOnce(new Error("upstream error"));
    const res = await app.request("/api/movie/tt1234567");
    expect(res.status).toBe(500);
  });
});
