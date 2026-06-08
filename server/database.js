import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isServerless = process.env.VERCEL === '1' || Boolean(process.env.NOW_REGION);
const DB_PATH = isServerless
  ? path.join(os.tmpdir(), 'zeps-database.json')
  : path.join(__dirname, 'database.json');

const defaultDatabase = {
  users: [],
  messages: [],
  contacts: [],
  stories: [],
  sessions: [],
  reports: []
};

class Database {
  constructor() {
    this.initializeDatabase();
  }

  initializeDatabase() {
    try {
      if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(defaultDatabase, null, 2));
      }
    } catch (error) {
      console.error('Erro ao inicializar banco de dados:', error);
    }
  }

  readDatabase() {
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Erro ao ler banco de dados:', error);
      return defaultDatabase;
    }
  }

  writeDatabase(data) {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Erro ao escrever banco de dados:', error);
    }
  }

  // Usuários
  getUserByEmail(email) {
    const db = this.readDatabase();
    console.log(`📊 [DB] Procurando email: "${email}" entre ${db.users.length} usuários`);
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      console.log(`✅ [DB] Usuário encontrado:`, user.name);
    } else {
      console.log(`❌ [DB] Usuário NÃO encontrado para email: ${email}`);
      if (db.users.length > 0) {
        console.log(`📋 [DB] Usuários cadastrados: ${db.users.map(u => u.email).join(', ')}`);
      } else {
        console.log(`⚠️  [DB] Nenhum usuário cadastrado no banco!`);
      }
    }
    return user;
  }

  getUserById(id) {
    const db = this.readDatabase();
    return db.users.find(u => u.id === id);
  }

  createUser(userData) {
    const db = this.readDatabase();
    const user = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    this.writeDatabase(db);
    return user;
  }

  updateUser(id, updates) {
    const db = this.readDatabase();
    const userIndex = db.users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      db.users[userIndex] = { ...db.users[userIndex], ...updates };
      this.writeDatabase(db);
      return db.users[userIndex];
    }
    return null;
  }

  getAllUsers() {
    const db = this.readDatabase();
    return db.users;
  }

  // Mensagens
  addMessage(messageData) {
    const db = this.readDatabase();
    const message = {
      id: Date.now().toString(),
      ...messageData,
      timestamp: new Date().toISOString()
    };
    db.messages.push(message);
    this.writeDatabase(db);
    return message;
  }

  getMessages(limit = 100) {
    const db = this.readDatabase();
    return db.messages.slice(-limit);
  }

  // Contatos
  addContact(userId, contactData) {
    const db = this.readDatabase();
    const contact = {
      id: Date.now().toString(),
      userId,
      ...contactData,
      createdAt: new Date().toISOString()
    };
    db.contacts.push(contact);
    this.writeDatabase(db);
    return contact;
  }

  getUserContacts(userId) {
    const db = this.readDatabase();
    return db.contacts.filter(c => c.userId === userId);
  }

  deleteContact(userId, contactId) {
    const db = this.readDatabase();
    db.contacts = db.contacts.filter(c => !(c.userId === userId && c.id === contactId));
    this.writeDatabase(db);
  }

  // Stories/Posts
  addStory(storyData) {
    const db = this.readDatabase();
    const story = {
      id: Date.now().toString(),
      ...storyData,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: []
    };
    db.stories.push(story);
    this.writeDatabase(db);
    return story;
  }

  getStories(limit = 50) {
    const db = this.readDatabase();
    return db.stories.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, limit);
  }

  deleteStory(userId, storyId) {
    const db = this.readDatabase();
    const storyIndex = db.stories.findIndex(s => s.userId === userId && s.id === storyId);
    if (storyIndex !== -1) {
      db.stories.splice(storyIndex, 1);
      this.writeDatabase(db);
      return true;
    }
    return false;
  }

  likeStory(storyId) {
    const db = this.readDatabase();
    const story = db.stories.find(s => s.id === storyId);
    if (story) {
      story.likes = (story.likes || 0) + 1;
      this.writeDatabase(db);
      return story;
    }
    return null;
  }

  // Sessões
  createSession(userId, socketId) {
    const db = this.readDatabase();
    db.sessions.push({
      userId,
      socketId,
      connectedAt: new Date().toISOString()
    });
    this.writeDatabase(db);
  }

  removeSession(socketId) {
    const db = this.readDatabase();
    db.sessions = db.sessions.filter(s => s.socketId !== socketId);
    this.writeDatabase(db);
  }

  // Reports
  addReport(targetUserId, reporterId, reason) {
    const db = this.readDatabase();
    const report = {
      id: Date.now().toString(),
      targetUserId,
      reporterId,
      reason: reason || 'report',
      createdAt: new Date().toISOString()
    };
    db.reports = db.reports || [];
    db.reports.push(report);
    this.writeDatabase(db);
    return report;
  }
}

export default new Database();
