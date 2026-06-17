import { serve } from "@hono/node-server";
import app from "./app";
import path from "path";

process.loadEnvFile(path.join(__dirname, "..", ".env"));

const port = Number(process.env.PORT ?? 5005);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Listening on http://localhost:${info.port}`);
});

export default app;
