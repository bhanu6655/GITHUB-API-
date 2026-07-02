const { open } = require('sqlite');
const sqlite3 = require('sqlite3');

const initializeDB = async () => {
  try {
    const db = await open({
      filename: './database.sqlite',
      driver: sqlite3.Database
    });

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        name TEXT,
        bio TEXT,
        public_repos INTEGER,
        followers INTEGER,
        following INTEGER,
        company TEXT,
        location TEXT,
        github_created_at TEXT,
        analyzed_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.exec(createTableQuery);

    return db;
  } catch (error) {
    console.error(`DB Initialization Error: ${error.message}`);
    process.exit(1);
  }
};

const dbPromise = initializeDB();

module.exports = dbPromise;
