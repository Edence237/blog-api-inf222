// database.js
const Database = require('better-sqlite3');

// Create or connect database
const db = new Database('./blog.db'); // creates the file if not exists
console.log('Connected to SQLite database');

// Create table if it doesn't exist
db.prepare(`
  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT,
    author TEXT NOT NULL,
    category TEXT,
    tags TEXT,
    date TEXT
  )
`).run();

module.exports = db;