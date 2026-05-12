import Database from "better-sqlite3";

const db: Database.Database = new Database("experiments.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS assignments (
    user_id TEXT PRIMARY KEY,
    variant TEXT NOT NULL
  )
`);

export default db;