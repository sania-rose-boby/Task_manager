const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, '..', 'tasks.db');

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error('DB_OPEN_ERROR', err.message);
    process.exit(1);
  }
});

db.all('SELECT id, user_id, title, status, due_date, priority, created_at FROM tasks ORDER BY created_at DESC', [], (err, rows) => {
  if (err) {
    console.error('DB_QUERY_ERROR', err.message);
    process.exit(1);
  }
  console.log(JSON.stringify(rows, null, 2));
  process.exit(0);
});
