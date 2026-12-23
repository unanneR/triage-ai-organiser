import Database from "better-sqlite3";
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(here, "../../data/organiser.db");

mkdirSync(path.dirname(dbPath), { recursive: true });
export const db: Database.Database = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

export function migrate() {
  db.exec("CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)");
  const dir = path.join(here, "migrations");
  const applied = new Set(
    db.prepare("SELECT name FROM _migrations").all().map((r: any) => r.name as string)
  );
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (applied.has(file)) continue;
    db.transaction(() => {
      db.exec(readFileSync(path.join(dir, file), "utf8"));
      db.prepare("INSERT INTO _migrations (name, applied_at) VALUES (?, ?)")
        .run(file, new Date().toISOString());
    })();
    console.log("applied migration", file);
  }
}
