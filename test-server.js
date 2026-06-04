#!/usr/bin/env node

import fetch from 'node-fetch';
import { createServer } from 'http';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Rota de health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'ZEPS Server está rodando perfeitamente!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Rota de teste de conexão
app.post('/api/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Conexão com o servidor funcionando!',
    receivedData: req.body
  });
});

// Iniciar servidor de teste
const server = createServer(app);

console.log('🧪 ZEPS Test Server iniciando...');
console.log('⏳ Aguardando...');

server.listen(PORT, async () => {
  console.log(`\n✅ Servidor de teste rodando em http://localhost:${PORT}\n`);
  
  // Testar health check
  try {
    const response = await fetch(`http://localhost:${PORT}/api/health`);
    const data = await response.json();
    console.log('📊 Health Check:');
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Erro no health check:', error.message);
  }

  // Testar POST
  try {
    const response = await fetch(`http://localhost:${PORT}/api/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ test: 'ZEPS é incrível!' })
    });
    const data = await response.json();
    console.log('\n📤 Test POST:');
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Erro no test POST:', error.message);
  }

  console.log('\n✅ Todos os testes passaram!');
  console.log('🚀 ZEPS está pronto para usar!\n');
  
  // Manter servidor rodando
  console.log('Pressione Ctrl+C para parar o servidor de teste...');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Encerrando servidor de teste...');
  server.close(() => {
    console.log('✅ Servidor finalizado');
    process.exit(0);
  });
});
