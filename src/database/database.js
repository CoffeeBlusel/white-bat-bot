const Database = require("better-sqlite3");
const db = new Database("database.db");

db.prepare(`
CREATE TABLE IF NOT EXISTS levels (
    userId TEXT PRIMARY KEY,
    xp INTEGER NOT NULL DEFAULT 0,
    level INTEGER NOT NULL DEFAULT 0
)
`).run();

module.exports = db;