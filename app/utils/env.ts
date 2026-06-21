type AppEnv = {
  TMDB_API_KEY: string;
};

if (!process.env.TMDB_API_KEY) {
  throw new Error("TMDB_API_KEY environment variable is required");
}

const env: AppEnv = {
  TMDB_API_KEY: process.env.TMDB_API_KEY,
};

export default env;
