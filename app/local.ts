import { serve } from "@hono/node-server";
import path from "path";

process.loadEnvFile(path.join(__dirname, "..", ".env"));

// eslint-disable-next-line @typescript-eslint/no-require-imports
const app = (require("./app") as typeof import("./app")).default;

const port = Number(process.env.PORT ?? 5005);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Listening on http://localhost:${info.port}`);
});
