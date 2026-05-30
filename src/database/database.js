const path = require("path");
const Database = require("better-sqlite3");

const dbPath = path.join(__dirname, "bot.db"); 
const db = new Database(dbPath);

db.prepare(`
CREATE TABLE IF NOT EXISTS levels (
    userId TEXT PRIMARY KEY,
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 0
);
`).run();

module.exports = db;