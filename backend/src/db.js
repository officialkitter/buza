const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// SQLite database file
const dbPath = path.join(__dirname, '..', 'buza.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    // Enable foreign keys
    db.run('PRAGMA foreign_keys = ON');
    db.run('PRAGMA journal_mode = WAL');
  }
});

// Helper function to run queries synchronously using callbacks
const run = (sql, params = [], silent = false) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) {
        if (!silent) {
          console.error('Database error:', err);
        }
        reject(err);
      } else {
        resolve({ lastInsertRowid: this.lastID, changes: this.changes });
      }
    });
  });
};

const get = (sql, params = [], silent = false) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        if (!silent) {
          console.error('Database error:', err);
        }
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

const all = (sql, params = [], silent = false) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        if (!silent) {
          console.error('Database error:', err);
        }
        reject(err);
      } else {
        resolve(rows || []);
      }
    });
  });
};

module.exports = { db, run, get, all };
