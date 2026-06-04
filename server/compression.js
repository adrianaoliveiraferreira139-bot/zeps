import zlib from 'zlib';
import { promisify } from 'util';

const gzip = promisify(zlib.gzip);
const gunzip = promisify(zlib.gunzip);
const deflate = promisify(zlib.deflate);
const inflate = promisify(zlib.inflate);

/**
 * Serviço de Compressão de Dados
 * Reduz tamanho de payloads em até 80% para melhor performance
 */
class CompressionService {
  /**
   * Comprimir dados com GZIP
   */
  async compressWithGzip(data) {
    try {
      const json = typeof data === 'string' ? data : JSON.stringify(data);
      const buffer = Buffer.from(json, 'utf-8');
      const compressed = await gzip(buffer);
      
      const ratio = ((1 - compressed.length / buffer.length) * 100).toFixed(2);
      console.log(`📦 GZIP: ${buffer.length} → ${compressed.length} bytes (${ratio}% redução)`);
      
      return compressed.toString('base64');
    } catch (error) {
      console.error('❌ Erro na compressão GZIP:', error.message);
      throw error;
    }
  }

  /**
   * Descomprimir dados GZIP
   */
  async decompressGzip(compressedData) {
    try {
      const buffer = Buffer.from(compressedData, 'base64');
      const decompressed = await gunzip(buffer);
      const json = decompressed.toString('utf-8');
      
      return JSON.parse(json);
    } catch (error) {
      console.error('❌ Erro na descompressão GZIP:', error.message);
      throw error;
    }
  }

  /**
   * Comprimir com DEFLATE (mais rápido que GZIP)
   */
  async compressWithDeflate(data) {
    try {
      const json = typeof data === 'string' ? data : JSON.stringify(data);
      const buffer = Buffer.from(json, 'utf-8');
      const compressed = await deflate(buffer);
      
      const ratio = ((1 - compressed.length / buffer.length) * 100).toFixed(2);
      console.log(`📦 DEFLATE: ${buffer.length} → ${compressed.length} bytes (${ratio}% redução)`);
      
      return compressed.toString('base64');
    } catch (error) {
      console.error('❌ Erro na compressão DEFLATE:', error.message);
      throw error;
    }
  }

  /**
   * Descomprimir DEFLATE
   */
  async decompressDeflate(compressedData) {
    try {
      const buffer = Buffer.from(compressedData, 'base64');
      const decompressed = await inflate(buffer);
      const json = decompressed.toString('utf-8');
      
      return JSON.parse(json);
    } catch (error) {
      console.error('❌ Erro na descompressão DEFLATE:', error.message);
      throw error;
    }
  }

  /**
   * Comprimir apenas conteúdo de mensagem
   */
  async compressMessage(message) {
    return {
      ...message,
      content: await this.compressWithDeflate(message.content),
      compressed: true
    };
  }

  /**
   * Descomprimir mensagem
   */
  async decompressMessage(message) {
    if (!message.compressed) return message;

    return {
      ...message,
      content: await this.decompressDeflate(message.content),
      compressed: false
    };
  }

  /**
   * Analisar taxa de compressão
   */
  analyzeCompression(data) {
    const original = typeof data === 'string' ? data : JSON.stringify(data);
    const size = Buffer.byteLength(original, 'utf-8');
    
    return {
      original: original,
      sizeBytes: size,
      sizeKB: (size / 1024).toFixed(2),
      characters: original.length,
      type: typeof data
    };
  }
}

export default new CompressionService();
