import env from "./env";

const TIMEOUT_MS = 30_000;

type Options = {
  body?: Record<string, any>;
  useBearerToken?: boolean;
  mimicHeaders?: boolean;
  queryString?: Record<string, string>;
  method?: "GET" | "POST";
};

const MIMIC_HEADERS = {
  Accept: "application/graphql+json, application/json",
  "Accept-Language": "en-US,en;q=0.9",
  "Content-Type": "application/json",
  Origin: "https://www.imdb.com",
  Priority: "u=1, i",
  "User-Agent":
    "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Mobile Safari/537.36",
};

/**
 * Shared HTTP client for all outbound API calls.
 * Appends query params, sets a 30s timeout, and throws on non-2xx responses.
 * `mimicHeaders` spoofs a browser User-Agent for IMDb (which blocks server requests).
 * `useBearerToken` injects the TMDB_API_KEY from env.
 * @throws {Error} if the response status is not ok, with the response body as the message
 */
export async function appFetch<T>(url: string, options?: Options): Promise<T> {
  const fullUrl = new URL(url);
  const headers = { "Content-Type": "application/json" };

  if (options?.queryString) {
    Object.entries(options.queryString).forEach(([key, value]) => {
      fullUrl.searchParams.append(key, value);
    });
  }

  if (options?.mimicHeaders) {
    Object.assign(headers, MIMIC_HEADERS);
  }

  if (options?.useBearerToken) {
    Object.assign(headers, { Authorization: `Bearer ${env.TMDB_API_KEY}` });
  }

  const response = await fetch(fullUrl, {
    method: options?.method ?? "GET",
    headers,
    body:
      options?.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) throw new Error(await response.text());

  return response.json() as Promise<T>;
}
