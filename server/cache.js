/**
 * Sistema de Cache Inteligente
 * Reduz latência e melhora performance significativamente
 */

class CacheService {
  constructor() {
    this.cache = new Map(); // Armazenar em memória
    this.DEFAULT_TTL = 5 * 60 * 1000; // 5 minutos
  }

  /**
   * Armazenar valor em cache
   */
  set(key, value, ttl = this.DEFAULT_TTL) {
    const expiresAt = Date.now() + ttl;
    this.cache.set(key, { value, expiresAt });
    console.log(`💾 Cache: ${key} armazenado (TTL: ${ttl / 1000}s)`);
  }

  /**
   * Recuperar valor do cache
   */
  get(key) {
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    // Verificar se expirou
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      console.log(`🗑️ Cache expirou: ${key}`);
      return null;
    }

    console.log(`✅ Cache hit: ${key}`);
    return entry.value;
  }

  /**
   * Verificar se chave existe e está válida
   */
  has(key) {
    const entry = this.cache.get(key);
    
    if (!entry) return false;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  /**
   * Remover item do cache
   */
  delete(key) {
    return this.cache.delete(key);
  }

  /**
   * Limpar todo o cache
   */
  clear() {
    const size = this.cache.size;
    this.cache.clear();
    console.log(`🧹 Cache limpo (${size} itens removidos)`);
  }

  /**
   * Limpar itens expirados
   */
  cleanup() {
    let cleaned = 0;
    for (const [key, entry] of this.cache) {
      if (Date.now() > entry.expiresAt) {
        this.cache.delete(key);
        cleaned++;
      }
    }
    console.log(`🧹 Limpeza: ${cleaned} itens expirados removidos`);
  }

  /**
   * Cache para usuários online
   */
  cacheUserStatus(userId, status) {
    this.set(`user:status:${userId}`, status, 30 * 1000); // 30 segundos
  }

  /**
   * Cache para mensagens
   */
  cacheMessage(messageId, message) {
    this.set(`message:${messageId}`, message, 60 * 60 * 1000); // 1 hora
  }

  /**
   * Cache para contatos do usuário
   */
  cacheUserContacts(userId, contacts) {
    this.set(`contacts:${userId}`, contacts, 10 * 60 * 1000); // 10 minutos
  }

  /**
   * Obter estatísticas do cache
   */
  getStats() {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.keys())
    };
  }
}

export default new CacheService();
