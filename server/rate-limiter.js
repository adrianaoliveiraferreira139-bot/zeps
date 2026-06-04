/**
 * Serviço de Rate Limiting
 * Protege contra spam e DDoS, como WhatsApp faz
 */
class RateLimiterService {
  constructor() {
    this.requests = new Map(); // { userId: [timestamps] }
    this.blockList = new Map(); // { userId: blockUntil }
  }

  /**
   * Verificar se usuário está bloqueado
   */
  isBlocked(userId) {
    const blockUntil = this.blockList.get(userId);
    
    if (blockUntil && Date.now() < blockUntil) {
      return true;
    }

    if (blockUntil) {
      this.blockList.delete(userId);
    }

    return false;
  }

  /**
   * Registrar requisição do usuário
   */
  recordRequest(userId, limit = 100, windowMs = 60000) {
    // Remover usuário do blockList se tempo expirou
    if (this.isBlocked(userId)) {
      return false;
    }

    // Obter histórico de requisições
    const now = Date.now();
    const requests = this.requests.get(userId) || [];

    // Remover requisições fora da janela de tempo
    const recentRequests = requests.filter(
      timestamp => now - timestamp < windowMs
    );

    // Verificar se excedeu o limite
    if (recentRequests.length >= limit) {
      // Bloquear por 5 minutos
      const blockUntil = now + 5 * 60 * 1000;
      this.blockList.set(userId, blockUntil);
      
      console.warn(`⛔ Usuário ${userId} bloqueado até ${new Date(blockUntil).toISOString()}`);
      return false;
    }

    // Adicionar nova requisição
    recentRequests.push(now);
    this.requests.set(userId, recentRequests);

    return true;
  }

  /**
   * Middleware Express para rate limiting
   */
  middleware(limit = 100, windowMs = 60000) {
    return (req, res, next) => {
      const userId = req.user?.id || req.ip;

      if (!this.recordRequest(userId, limit, windowMs)) {
        return res.status(429).json({
          success: false,
          message: 'Muitas requisições. Tente novamente em alguns minutos.'
        });
      }

      next();
    };
  }

  /**
   * Registrar limite específico para WebSocket
   */
  recordWebSocketMessage(userId, limit = 50, windowMs = 60000) {
    return this.recordRequest(userId, limit, windowMs);
  }

  /**
   * Obter estatísticas de um usuário
   */
  getStats(userId) {
    const requests = this.requests.get(userId) || [];
    const now = Date.now();
    const windowMs = 60000;
    const recentRequests = requests.filter(
      timestamp => now - timestamp < windowMs
    );

    return {
      userId,
      totalRequests: requests.length,
      recentRequests: recentRequests.length,
      isBlocked: this.isBlocked(userId),
      blockedUntil: this.blockList.get(userId) || null
    };
  }

  /**
   * Desbloquear usuário manualmente
   */
  unblock(userId) {
    this.blockList.delete(userId);
    this.requests.delete(userId);
    console.log(`✅ Usuário ${userId} desbloqueado`);
  }

  /**
   * Limpar dados antigos
   */
  cleanup() {
    const now = Date.now();
    let cleaned = 0;

    // Limpar requisições antigas
    for (const [userId, requests] of this.requests) {
      const recentRequests = requests.filter(
        timestamp => now - timestamp < 3600000 // 1 hora
      );

      if (recentRequests.length === 0) {
        this.requests.delete(userId);
        cleaned++;
      } else if (recentRequests.length < requests.length) {
        this.requests.set(userId, recentRequests);
      }
    }

    // Limpar bloqueios expirados
    for (const [userId, blockUntil] of this.blockList) {
      if (now > blockUntil) {
        this.blockList.delete(userId);
        cleaned++;
      }
    }

    console.log(`🧹 Rate Limiter: ${cleaned} registros antigos removidos`);
  }
}

export default new RateLimiterService();
