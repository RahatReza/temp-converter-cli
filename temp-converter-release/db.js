// db.js
const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, 'audit.db');
const db = new Database(dbPath);

// Create audit table if not exists
db.exec(`
  CREATE TABLE IF NOT EXISTS conversions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    input_value REAL NOT NULL,
    input_unit TEXT NOT NULL,
    output_value REAL NOT NULL,
    output_unit TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;