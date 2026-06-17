# flickpick-api

REST API for movie and TV series data, built with [Hono](https://hono.dev) on Node.js. Combines IMDb (metadata, cast, ratings) and TMDB (backdrop images, season info) into a single unified response.

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/search?q=` | Search for movies and TV series |
| GET | `/api/movie/:imdbId` | Get full details for a movie |
| GET | `/api/tv/:imdbId` | Get full details for a TV series |

All responses follow the shape `{ data: ... }` on success or `{ error: "..." }` on failure.

## Setup

**Prerequisites:** Node.js 22+, a [TMDB API key](https://developer.themoviedb.org/docs/getting-started)

```bash
npm install
```

Create a `.env` file in the project root:

```env
TMDB_API_KEY=your_tmdb_bearer_token
PORT=5005
```

## Development

```bash
npm run dev      # start with hot reload (tsx watch)
npm run build    # compile TypeScript
npm start        # run compiled output
```

## Testing

```bash
npm test
```

Tests use Jest with mocked service and HTTP layers — no real API calls are made.

## Project Structure

```
app/
  app.ts                        # Hono routes
  index.ts                      # server entry point
  services/
    get-media-item-details.ts   # orchestrator (merges IMDb + TMDB)
    imdb/                       # IMDb data source
    tmdb/                       # TMDB data source
  types/                        # shared domain types
  utils/                        # fetch client, formatters, errors
test/
  flickpick-api.test.ts         # route tests
  services/                     # service unit tests
```

## Data Sources

- **IMDb** — primary source for title metadata, cast, ratings, and genres via the internal GraphQL API
- **TMDB** — used for backdrop images and season/episode lists via the public REST API (requires API key)

IMDb is the primary source — if it fails the request fails. TMDB failure is non-fatal and results in a missing backdrop and episodes.
