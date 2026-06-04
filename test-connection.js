// Teste de conexão com servidor
async function testarConexao() {
  console.log('🔍 Testando conexão com servidor...');
  
  try {
    const response = await fetch('http://localhost:3001/api/auth/send-verification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'teste@email.com' })
    });

    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response:', data);
    
    if (response.ok) {
      console.log('✅ Conexão OK! Código:', data.code);
    } else {
      console.log('❌ Erro:', data.message);
    }
  } catch (error) {
    console.error('❌ Erro de conexão:', error.message);
    console.error('Verifique se:');
    console.error('1. O servidor backend está rodando em http://localhost:3001');
    console.error('2. Não há firewall bloqueando a porta 3001');
    console.error('3. O Node.js está funcionando corretamente');
  }
}

testarConexao();
