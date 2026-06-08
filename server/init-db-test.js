/**
 * Script para inicializar o banco de dados com usuários de teste
 * Execute: node init-db-test.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'database.json');

const testUsers = [
  {
    id: '1780600000001',
    name: 'Administrador',
    email: 'admin@zeps.com',
    password: '123456',
    avatar: '👨‍💼',
    bio: 'Administrador do sistema',
    phone: '+55 11 98765-4321',
    verified: true,
    photoUrl: null,
    accountType: 'empresarial',
    birthDate: '1990-01-15',
    avatarId: '1',
    avatarName: 'admin',
    businessProducts: [],
    stats: {
      messages: 0,
      followers: 0,
      sales: 0,
      products: 0
    },
    createdAt: new Date().toISOString()
  },
  {
    id: '1780600000002',
    name: 'Usuário Teste',
    email: 'teste@zeps.com',
    password: '123456',
    avatar: '👤',
    bio: 'Usuário de teste',
    phone: '',
    verified: true,
    photoUrl: null,
    accountType: 'cliente',
    birthDate: '1995-05-20',
    avatarId: '2',
    avatarName: 'test',
    businessProducts: [],
    stats: {
      messages: 0,
      followers: 0,
      sales: 0,
      products: 0
    },
    createdAt: new Date().toISOString()
  }
  ,
  {
    id: '1780600000003',
    name: 'Zeps Chat Admin',
    email: 'zepschat@gmail.com',
    password: 'hiago1993',
    avatar: '👨‍💼',
    bio: 'Conta administrativa fixa',
    phone: '',
    verified: true,
    photoUrl: null,
    accountType: 'empresarial',
    birthDate: null,
    avatarId: '1',
    avatarName: 'zeos',
    businessProducts: [],
    stats: {
      messages: 0,
      followers: 0,
      sales: 0,
      products: 0
    },
    createdAt: new Date().toISOString()
  }
];

try {
  // Read existing database
  let db = { users: [], messages: [], contacts: [], stories: [], sessions: [], reports: [] };
  
  if (fs.existsSync(dbPath)) {
    const fileContent = fs.readFileSync(dbPath, 'utf8');
    db = JSON.parse(fileContent);
  }

  // Remove existing test users
  db.users = db.users.filter(u => 
    u.email !== 'admin@zeps.com' && 
    u.email !== 'teste@zeps.com'
  );

  // Add test users
  db.users = [...db.users, ...testUsers];

  // Write back to file
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  
  console.log('✅ Banco de dados inicializado com usuários de teste!');
  console.log('\n📋 Usuários criados:');
  testUsers.forEach(user => {
    console.log(`  📧 ${user.email} / 🔑 ${user.password}`);
  });
  console.log('\n💡 Use esses dados para testar o login.');
  
} catch (err) {
  console.error('❌ Erro ao inicializar banco de dados:', err.message);
  process.exit(1);
}
