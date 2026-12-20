import "dotenv/config";
import Fastify from "fastify";
import { migrate, db } from "./db/index.js";

migrate();

const app = Fastify({ logger: { redact: ["req.headers.authorization"] } });

app.get("/api/health", async () => ({
  ok: true,
  notes: (db.prepare("SELECT COUNT(*) AS n FROM notes").get() as { n: number }).n,
}));

const port = Number(process.env.PORT ?? 3001);
await app.listen({ port, host: "127.0.0.1" });
