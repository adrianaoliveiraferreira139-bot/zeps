import crypto from 'crypto';
import CryptoJS from 'crypto-js';

/**
 * Sistema de Criptografia End-to-End (Similar ao Signal Protocol)
 * Usado para cifrar mensagens entre usuários
 */

class EncryptionService {
  constructor() {
    // Chave secreta para o servidor (em produção usar variável de ambiente)
    this.SERVER_SECRET = process.env.ENCRYPTION_KEY || 'zeps-secret-2026-prod';
  }

  /**
   * Gera um par de chaves pública/privada para um usuário
   */
  generateKeyPair() {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', {
      namedCurve: 'prime256v1',
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'sec1', format: 'pem' }
    });

    return {
      publicKey,
      privateKey,
      createdAt: new Date().toISOString()
    };
  }

  /**
   * Criptografa uma mensagem com AES-256
   */
  encryptMessage(message, sharedSecret) {
    const encrypted = CryptoJS.AES.encrypt(message, sharedSecret).toString();
    return encrypted;
  }

  /**
   * Descriptografa uma mensagem
   */
  decryptMessage(encryptedMessage, sharedSecret) {
    try {
      const decrypted = CryptoJS.AES.decrypt(encryptedMessage, sharedSecret);
      return decrypted.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error('Erro ao descriptografar mensagem:', error);
      return '';
    }
  }

  /**
   * Cria um hash seguro para senhas
   */
  hashPassword(password) {
    const hash = CryptoJS.SHA256(password + this.SERVER_SECRET).toString();
    return hash;
  }

  /**
   * Verifica se a senha corresponde ao hash
   */
  verifyPassword(password, hash) {
    const passwordHash = this.hashPassword(password);
    return passwordHash === hash;
  }

  /**
   * Gera um IV (Initialization Vector) aleatório para melhor segurança
   */
  generateIV() {
    return crypto.randomBytes(16).toString('hex');
  }

  /**
   * Criptografa dados com IV
   */
  encryptWithIV(data, key, iv) {
    const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(key, 'hex'), Buffer.from(iv, 'hex'));
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return `${iv}:${encrypted}`;
  }

  /**
   * Descriptografa dados com IV
   */
  decryptWithIV(encryptedData, key) {
    const [iv, encrypted] = encryptedData.split(':');
    const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(key, 'hex'), Buffer.from(iv, 'hex'));
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }

  /**
   * Calcula HMAC para verificar integridade das mensagens
   */
  calculateHMAC(data, secret) {
    return CryptoJS.HmacSHA256(data, secret).toString();
  }

  /**
   * Verifica HMAC
   */
  verifyHMAC(data, hmac, secret) {
    const calculatedHMAC = this.calculateHMAC(data, secret);
    return calculatedHMAC === hmac;
  }
}

export default new EncryptionService();
