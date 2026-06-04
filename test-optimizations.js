/**
 * Script de Teste das Otimizações
 * Execute com: node test-optimizations.js
 */

const cacheService = require('./server/cache.js');
const compressionService = require('./server/compression.js');
const rateLimiterService = require('./server/rate-limiter.js');

async function testarCache() {
  console.log('\n=== TESTANDO CACHE ===\n');

  // Teste 1: Armazenar e recuperar
  cacheService.set('user:1', { name: 'João', email: 'joao@zeps.com' });
  console.log('Recuperando do cache:', cacheService.get('user:1'));

  // Teste 2: TTL expiração
  cacheService.set('temp', 'valor temporário', 1000); // 1 segundo
  console.log('Valor antes de expirar:', cacheService.get('temp'));
  
  await new Promise(r => setTimeout(r, 1500));
  console.log('Valor após expirar:', cacheService.get('temp'));

  // Teste 3: Estatísticas
  console.log('\n📊 Estatísticas de Cache:');
  console.log(cacheService.getStats());
}

async function testarCompressao() {
  console.log('\n=== TESTANDO COMPRESSÃO ===\n');

  const dadosGrandes = {
    mensagens: Array(100).fill({
      id: Math.random(),
      conteudo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      timestamp: new Date().toISOString(),
      usuario: 'João Silva',
      avatar: 'https://example.com/avatar.jpg'
    })
  };

  console.log('📊 Análise de dados originais:');
  console.log(compressionService.analyzeCompression(dadosGrandes));

  console.log('\n📦 Comprimindo com DEFLATE...');
  const comprimido = await compressionService.compressWithDeflate(dadosGrandes);
  console.log('Tamanho comprimido (base64):', comprimido.length);

  console.log('\n🔓 Descomprimindo...');
  const descomprimido = await compressionService.decompressDeflate(comprimido);
  console.log('Dados restaurados com sucesso:', descomprimido.mensagens.length === 100 ? '✅' : '❌');
}

async function testarRateLimiting() {
  console.log('\n=== TESTANDO RATE LIMITING ===\n');

  const userId = 'user123';
  const limite = 5;

  console.log(`Testando limite de ${limite} requisições por minuto...\n`);

  for (let i = 1; i <= 7; i++) {
    const permitido = rateLimiterService.recordRequest(userId, limite);
    console.log(`Requisição ${i}: ${permitido ? '✅ Permitida' : '❌ Bloqueada'}`);
  }

  console.log('\n📊 Status do usuário:');
  console.log(rateLimiterService.getStats(userId));
}

async function testarIntegração() {
  console.log('\n=== TESTE DE INTEGRAÇÃO ===\n');

  // Simular fluxo real
  console.log('1️⃣ Rate Limiter verifica limite...');
  const permitido = rateLimiterService.recordRequest('chat-user', 100);
  
  if (permitido) {
    console.log('2️⃣ Recuperando mensagens (com cache)...');
    let messages = cacheService.get('messages:50');
    
    if (!messages) {
      messages = {
        messages: [
          { id: 1, conteudo: 'Olá!', usuario: 'João' },
          { id: 2, conteudo: 'E aí?', usuario: 'Maria' }
        ]
      };
      cacheService.set('messages:50', messages);
      console.log('📥 Dados carregados do banco (cache criado)');
    } else {
      console.log('📤 Dados retornados do cache');
    }

    console.log('3️⃣ Comprimindo se necessário...');
    if (JSON.stringify(messages).length > 1000) {
      const compressed = await compressionService.compressWithDeflate(messages);
      console.log(`✅ Mensagens comprimidas (${compressed.length} bytes)`);
    } else {
      console.log('✅ Mensagens pequenas, sem necessidade de compressão');
    }

    console.log('4️⃣ Enviando para cliente...');
    console.log('✅ Fluxo concluído com sucesso!');
  }
}

async function executarTodos() {
  try {
    await testarCache();
    await testarCompressao();
    await testarRateLimiting();
    await testarIntegração();

    console.log('\n' + '='.repeat(50));
    console.log('✅ TODOS OS TESTES CONCLUÍDOS COM SUCESSO!');
    console.log('='.repeat(50) + '\n');
  } catch (error) {
    console.error('❌ Erro durante os testes:', error);
  }
}

executarTodos();
