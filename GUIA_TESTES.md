🧪 GUIA DE TESTES - ZEPS MESSAGING APP
======================================

## ✨ COMEÇANDO

Antes de tudo, verifique se ambos os serviços estão rodando:

```bash
# Terminal 1 - Servidor
npm run server
# Deve aparecer:
# 🚀 ZEPS Server - Moderno e Escalável
# ✅ WebSocket (Tempo Real) ativo
# 🔐 Criptografia End-to-End ativa
# 💾 Cache Inteligente ativo
# 📦 Compressão de Dados ativa
# ⛔ Rate Limiting ativo
# 🚀 Servidor rodando em http://localhost:3001

# Terminal 2 - Cliente
cd client && npm run dev
# Deve aparecer:
# ➜ Local: http://localhost:5173/
```

## 📱 TESTE 1: REGISTRO DE NOVO USUÁRIO

### Passo 1: Abra a aplicação
- Acesse: http://localhost:5173
- Clique em "Criar Conta"

### Passo 2: Preencha o formulário
1. **Email**: usuario1@teste.com
2. **Nome**: João Silva
3. **Tipo de Conta**: Cliente (👤)
4. **Senha**: senha123
5. **Avatar**: Escolha um emoji

### Passo 3: Verifique no banco
- Abra `server/database.json`
- Procure pelo usuário em `"users"`
- Deve conter: `id`, `name`, `email`, `password` (hash), `accountType`, `avatar`

### ✅ Sucesso Se:
- Usuário foi criado no banco de dados
- Recebeu token JWT
- Foi redirecionado para a home

---

## 🔐 TESTE 2: CRIPTOGRAFIA END-TO-END

### O que testar:
A aplicação criptografa automaticamente todas as mensagens

### Verificar:
1. Abra `server/encryption.js`
2. Veja a classe `EncryptionService`
3. Métodos disponíveis:
   - `encryptMessage()` - AES-256
   - `calculateHMAC()` - Integridade
   - `hashPassword()` - Segurança

### ✅ Sucesso Se:
- Mensagens no banco estão em formato criptografado
- HMAC é verificado antes de entregar

---

## 💬 TESTE 3: CACHE INTELIGENTE

### O que testar:
Requisições ao servidor são cacheadas inteligentemente

### Como verificar:

1. **Primeira requisição** (sem cache):
   ```bash
   curl http://localhost:3001/api/messages
   # Deve mostrar: "📥 Mensagens carregadas do banco de dados"
   ```

2. **Segunda requisição** (com cache):
   ```bash
   curl http://localhost:3001/api/messages
   # Deve mostrar: "📤 Mensagens retornadas do cache"
   ```

3. **Verifique os logs** do servidor:
   - Você deve ver `✅ Cache hit: messages:100`

### ✅ Sucesso Se:
- Primeira requisição é lenta (lê do banco)
- Segunda é rápida (vem do cache)
- Economia: ~95% de tempo

---

## 📦 TESTE 4: COMPRESSÃO DE DADOS

### O que testar:
Grandes payloads são comprimidos automaticamente

### Como verificar:

1. **Adicione muitas mensagens** ao banco (no database.json)

2. **Envie uma requisição**:
   ```bash
   curl "http://localhost:3001/api/messages?limit=100"
   ```

3. **Verifique os logs** do servidor:
   - Deve mostrar: `📦 DEFLATE: 50000 → 15000 bytes (70% redução)`

### ✅ Sucesso Se:
- Dados foram comprimidos
- Taxa de redução é > 50%
- Tempo de resposta é rápido

---

## ⛔ TESTE 5: RATE LIMITING

### O que testar:
Proteção contra spam e DDoS

### Como verificar:

1. **Faça muitas requisições rapidamente**:
   ```bash
   for i in {1..150}; do curl http://localhost:3001/api/health; done
   ```

2. **Após 100 requisições**:
   - Você verá: `HTTP 429 Too Many Requests`
   - Mensagem: "Muitas requisições. Tente novamente em alguns minutos."

3. **Verifique os logs** do servidor:
   - Deve mostrar: `⛔ Usuário 127.0.0.1 bloqueado`

### ✅ Sucesso Se:
- Aplicação bloqueia após 100 req/minuto
- Retorna erro 429
- Usuário é desbloqueado após 5 minutos

---

## 🔌 TESTE 6: WEBSOCKETS EM TEMPO REAL

### O que testar:
Conexões persistentes e mensagens instantâneas

### Como verificar:

1. **Abra 2 abas do navegador**
   - Aba 1: http://localhost:5173 (Usuário A)
   - Aba 2: http://localhost:5173 (Usuário B)

2. **Faça login com usuários diferentes**
   - Aba 1: usuario1@teste.com / senha123
   - Aba 2: usuario2@teste.com / senha123

3. **Verifique os logs** do servidor:
   - Deve mostrar: `📱 Novo usuário conectado: socket-id-123`
   - E: `📱 Novo usuário conectado: socket-id-456`

4. **Teste indicador de digitação**:
   - Comece a digitar na Aba 1
   - Aba 2 deve mostrar "Usuário está digitando..."

### ✅ Sucesso Se:
- Ambos os usuários conectam
- Mensagens chegam em < 100ms
- Indicadores funcionam em tempo real

---

## 📊 TESTE 7: ESTATÍSTICAS DO SERVIDOR

### Como acessar:
```bash
curl http://localhost:3001/api/health
```

### Resposta esperada:
```json
{
  "status": "Server running",
  "cache": {
    "size": 5,
    "entries": [
      "user:status:123",
      "messages:100",
      "contacts:456",
      ...
    ]
  },
  "rateLimiter": {
    "activeBlocks": 0
  },
  "timestamp": "2024-12-20T10:30:45.123Z"
}
```

### ✅ Sucesso Se:
- Cache tem itens
- Sem usuários bloqueados (para começar)
- Timestamp é atual

---

## 🎯 TESTE 8: PERFIL DE USUÁRIO

### Como testar:

1. **Faça login** como qualquer usuário

2. **Clique no menu lateral** > "Perfil"

3. **Verifique as informações**:
   - [x] Nome do usuário
   - [x] Email
   - [x] Avatar
   - [x] Tipo de conta (🏢 Empresarial ou 👤 Cliente)
   - [x] Status online/offline

### ✅ Sucesso Se:
- Todas as informações aparecem
- Badge de tipo de conta é correta
- Status é atualizado em tempo real

---

## 🔐 TESTE 9: SEGURANÇA

### O que testar:

1. **Token JWT**:
   - Faça login
   - Abra DevTools (F12) > Application > Cookies
   - Procure por `authToken`
   - Deve ser um JWT válido

2. **Criptografia de Senha**:
   - Abra `database.json`
   - Procure pela senha do usuário
   - NÃO deve ser a senha original
   - Deve ser um hash SHA-256

3. **Criptografia de Mensagem**:
   - Envie uma mensagem
   - Abra `database.json`
   - Campo `content` deve estar criptografado
   - NÃO deve conter o texto original

### ✅ Sucesso Se:
- Token é um JWT válido
- Passwords estão com hash
- Mensagens estão criptografadas

---

## ⚡ TESTE 10: PERFORMANCE

### Ferramenta: Chrome DevTools

1. **Abra DevTools** (F12)
2. Vá em **Network**
3. **Execute uma ação** (enviar mensagem)
4. Verifique:
   - **Latência**: < 100ms para WebSocket
   - **Tamanho**: Deve ser pequeno (comprimido)
   - **Cache**: Requisições repetidas < 1ms

### Benchmarks esperados:

```
Operação                 Tempo esperado  Resultado real
─────────────────────────────────────────────────────
Enviar mensagem          < 100ms         [_____]
Receber mensagem         < 100ms         [_____]
Cache hit                < 1ms           [_____]
Criptografia             < 10ms          [_____]
Compressão               5-50ms          [_____]
Login                    < 500ms         [_____]
Registrar                < 1000ms        [_____]
```

### ✅ Sucesso Se:
- WebSocket < 100ms
- Cache < 1ms
- Compressão funciona bem

---

## 🐛 TROUBLESHOOTING

### Problema: "Cannot connect to server"
**Solução:**
```bash
# Verifique se servidor está rodando
npm run server
# Deve aparecer: 🚀 Servidor rodando em http://localhost:3001
```

### Problema: "Cache miss"
**Solução:**
- Cache expira após 5 minutos
- Faça a requisição novamente dentro de 5 minutos
- Verifique os logs do servidor

### Problema: "Rate limiting ativo"
**Solução:**
```bash
# Aguarde 5 minutos ou remova o bloqueio
# Ou reinicie o servidor
npm run server
```

### Problema: "Webocket desconectado"
**Solução:**
- Verifique a conexão de internet
- Recarregue a página
- Reinicie o servidor

---

## ✅ CHECKLIST DE TESTES

- [ ] Teste 1: Registro funcionando
- [ ] Teste 2: Criptografia ativa
- [ ] Teste 3: Cache inteligente
- [ ] Teste 4: Compressão funciona
- [ ] Teste 5: Rate limiting protegendo
- [ ] Teste 6: WebSocket conectando
- [ ] Teste 7: API health OK
- [ ] Teste 8: Perfil exibindo corretamente
- [ ] Teste 9: Segurança validada
- [ ] Teste 10: Performance dentro do esperado

---

## 🎉 PARABÉNS!

Se você passou em todos os testes, a aplicação está **100% funcional** com todas as otimizações implementadas!

**Próximos passos:**
1. Testar com mais usuários
2. Implementar funcionalidades adicionais
3. Fazer deploy em produção

---

**Desenvolvido com ❤️ e rigor técnico**
