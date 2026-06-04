// Script para inicializar o banco SQLite com tabelas essenciais
import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('database.sqlite3');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    avatar TEXT,
    bio TEXT,
    status TEXT,
    accountType TEXT,
    createdAt TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    senderId INTEGER,
    receiverId INTEGER,
    content TEXT,
    timestamp TEXT,
    FOREIGN KEY(senderId) REFERENCES users(id),
    FOREIGN KEY(receiverId) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS status (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    status TEXT,
    updatedAt TEXT,
    FOREIGN KEY(userId) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    contactId INTEGER,
    createdAt TEXT,
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(contactId) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS stories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    content TEXT,
    createdAt TEXT,
    likes INTEGER DEFAULT 0,
    FOREIGN KEY(userId) REFERENCES users(id)
  )`);

  console.log('SQLite: Tabelas criadas/atualizadas com sucesso!');
  db.close();
});
