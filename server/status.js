import sqlite3 from 'sqlite3';
const db = new sqlite3.Database('database.sqlite3');

export function updateUserStatus(userId, status) {
  return new Promise((resolve, reject) => {
    const updatedAt = new Date().toISOString();
    db.run(
      `INSERT INTO status (userId, status, updatedAt) VALUES (?, ?, ?)
        ON CONFLICT(userId) DO UPDATE SET status=excluded.status, updatedAt=excluded.updatedAt`,
      [userId, status, updatedAt],
      function (err) {
        if (err) return reject(err);
        resolve({ success: true, userId, status, updatedAt });
      }
    );
  });
}

export function getUserStatus(userId) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT status, updatedAt FROM status WHERE userId = ? ORDER BY updatedAt DESC LIMIT 1`,
      [userId],
      (err, row) => {
        if (err) return reject(err);
        if (!row) return resolve({ success: false, message: 'Status não encontrado' });
        resolve({ success: true, status: row.status, updatedAt: row.updatedAt });
      }
    );
  });
}
