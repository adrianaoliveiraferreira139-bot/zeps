import db from './database.js';
import jwt from 'jsonwebtoken';

const VERIFICATION_CODES = {};
const JWT_SECRET = process.env.JWT_SECRET || 'zeps-secret-key-2026';
const SUPPORT_EMAIL = 'zepschat@gmail.com';

// Função para validar email
export function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Gerar e enviar código de verificação
export function sendVerificationCode(email) {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  VERIFICATION_CODES[email] = {
    code,
    timestamp: Date.now(),
    attempts: 0
  };
  
  console.log(`📧 Enviando código de recuperação para ${email} via ${SUPPORT_EMAIL}`);
  console.log(`📧 Código de verificação para ${email}: ${code}`);
  console.log(`💬 Email de verificação: ${SUPPORT_EMAIL}`);
  return { success: true, code, supportEmail: SUPPORT_EMAIL }; // Em produção, enviar por email real
}

// Verificar código de verificação
export function verifyEmailCode(email, code) {
  const stored = VERIFICATION_CODES[email];
  
  if (!stored) {
    return { success: false, message: 'Nenhum código solicitado para este email' };
  }

  if (Date.now() - stored.timestamp > 600000) { // 10 minutos
    delete VERIFICATION_CODES[email];
    return { success: false, message: 'Código expirado' };
  }

  if (stored.attempts >= 3) {
    delete VERIFICATION_CODES[email];
    return { success: false, message: 'Muitas tentativas. Solicite novo código' };
  }

  if (stored.code !== code) {
    stored.attempts++;
    return { success: false, message: `Código inválido. ${3 - stored.attempts} tentativas restantes` };
  }

  delete VERIFICATION_CODES[email];
  return { success: true, message: 'Email verificado' };
}

// Reset password via verification code
export function resetPassword(email, code, newPassword) {
  if (!email || !code || !newPassword) {
    return { success: false, message: 'Email, código e nova senha são obrigatórios' };
  }

  if (newPassword.length < 6) {
    return { success: false, message: 'Senha deve ter pelo menos 6 caracteres' };
  }

  const verification = verifyEmailCode(email, code);
  if (!verification.success) {
    return verification;
  }

  const user = db.getUserByEmail(email);
  if (!user) {
    return { success: false, message: 'Usuário não encontrado' };
  }

  const updatedUser = db.updateUser(user.id, { password: newPassword });
  if (!updatedUser) {
    return { success: false, message: 'Erro ao atualizar senha' };
  }

  return { success: true, message: 'Senha redefinida com sucesso' };
}

// Função para registrar novo usuário
export function registerUser(name, email, password, avatar = '👨‍💼', bio = 'Ativo agora', accountType = 'cliente', extra = {}) {
  // Verificar se email já existe
  const existingUser = db.getUserByEmail(email);
  if (existingUser) {
    return { success: false, message: 'Email já cadastrado' };
  }

  // Validar email
  if (!isValidEmail(email)) {
    return { success: false, message: 'Email inválido' };
  }

  // Validar senha
  if (password.length < 6) {
    return { success: false, message: 'Senha deve ter pelo menos 6 caracteres' };
  }

  const userPayload = {
    name: name.trim(),
    email: email.toLowerCase(),
    password: password, // Em produção, isso seria hasheado
    avatar,
    bio,
    phone: extra.phone || '',
    verified: true,
    photoUrl: extra.photoUrl || extra.photo || null,
    accountType: accountType, // 'cliente' ou 'empresarial'
    birthDate: extra.birthDate || null,
    avatarId: extra.avatarId || null,
    avatarName: extra.avatarName || null,
    businessProducts: [],
    stats: {
      messages: 0,
      followers: 0,
      sales: 0,
      products: 0
    },
    createdAt: new Date().toISOString()
  };

  if (extra.photoUrl) {
    userPayload.photoUrl = extra.photoUrl;
  }

  // Criar usuário
  const user = db.createUser(userPayload);

  // Gerar token JWT
  const token = generateToken(user);

  return { success: true, user: sanitizeUser(user), token };
}

// Função para login
export function loginUser(email, password) {
  console.log('🔐 [auth.js] Iniciando loginUser para:', email);
  
  const user = db.getUserByEmail(email);

  if (!user) {
    console.error('❌ [auth.js] Usuário não encontrado:', email);
    return { success: false, message: 'Email não encontrado' };
  }

  console.log('✅ [auth.js] Usuário encontrado:', user.name);

  // Verificar senha (em produção, comparar hash)
  if (user.password !== password) {
    console.error('❌ [auth.js] Senha incorreta para usuário:', email);
    return { success: false, message: 'Senha incorreta' };
  }

  console.log('✅ [auth.js] Senha correta!');

  // Gerar token JWT
  const token = generateToken(user);
  console.log('✅ [auth.js] Token gerado:', token.substring(0, 30) + '...');

  return { success: true, user: sanitizeUser(user), token };
}

// Gerar token JWT
export function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Verificar token JWT
export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return { success: true, decoded };
  } catch (error) {
    return { success: false, message: 'Token inválido ou expirado' };
  }
}

// Middleware para autenticação
export function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Token não fornecido' });
  }

  const result = verifyToken(token);
  if (!result.success) {
    return res.status(401).json({ message: result.message });
  }

  req.user = result.decoded;
  next();
}

// Função para remover informações sensíveis do usuário
function sanitizeUser(user) {
  const { password, ...sanitized } = user;
  return sanitized;
}

// Função para atualizar perfil
export function updateUserProfile(userId, updates) {
  const user = db.updateUser(userId, updates);
  if (user) {
    return { success: true, user: sanitizeUser(user) };
  }
  return { success: false, message: 'Usuário não encontrado' };
}

// Função para obter usuário por ID
export function getUserById(userId) {
  const user = db.getUserById(userId);
  if (user) {
    return { success: true, user: sanitizeUser(user) };
  }
  return { success: false, message: 'Usuário não encontrado' };
}

// Função para listar usuários públicos (sem info sensível)
export function getPublicUsers() {
  const users = db.getAllUsers();
  return users.map(sanitizeUser);
}

// Exportar email de suporte para uso em toda a app
export function getSupportEmail() {
  return SUPPORT_EMAIL;
}

