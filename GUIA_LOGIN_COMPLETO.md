# 🔐 GUIA DE TESTE - LOGIN ZEPS

## ✅ CORREÇÕES IMPLEMENTADAS

### 1. **Backend Unified** ✅
- ❌ Removido: `backend-zeps/server.js` (antigo/duplicado)
- ✅ Usando: `server/index.js` (moderno com rotas corretas)

### 2. **Rotas Padronizadas** ✅
```
POST /api/auth/login
POST /api/auth/register
POST /api/auth/verify-code
POST /api/auth/send-verification
POST /api/auth/recover-request
POST /api/auth/reset-password
```

### 3. **Resposta de Login Corrigida** ✅
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "1780600000001",
    "name": "Administrador",
    "email": "admin@zeps.com",
    "avatar": "👨‍💼",
    "bio": "Administrador do sistema",
    "accountType": "empresarial"
  }
}
```

### 4. **API_BASE Corrigida** ✅
- Desenvolvimento: `http://localhost:3001`
- Produção: Usa `VITE_API_URL` (configurável via variáveis de ambiente)
- Logs detalhados mostram qual URL está sendo usada

### 5. **Usuários de Teste Criados** ✅
```
Email: admin@zeps.com
Senha: 123456

Email: teste@zeps.com
Senha: 123456
```

### 6. **Logging Detalhado** ✅
**Frontend Console Logs:**
- URL da requisição
- Email enviado
- Status HTTP recebido
- Dados parseados
- Validação de token
- Mensagens de erro específicas

**Backend Terminal Logs:**
- Email e senha recebidos
- IP do cliente
- Procura no banco de dados
- Validação de credenciais
- Token gerado

---

## 🧪 TESTE LOCAL (LOCALHOST)

### 1. **Iniciar o Backend**
```bash
cd c:\Apps\ZEPS
npm start
```

Esperado:
```
🚀 Servidor rodando em http://localhost:3001
📁 Banco de dados: database.json
```

### 2. **Abrir Frontend (Desenvolvimento)**
```bash
cd c:\Apps\ZEPS\client
npm run dev
```

Acesse: `http://localhost:5173`

### 3. **Verificar Logs de Inicialização**
Abra DevTools (F12) e vá em **Console**. Deve aparecer:
```
🔧 API_BASE configurada para: http://localhost:3001
📱 Modo: development
🌍 Origin: http://localhost:5173
🌐 Hostname: localhost
```

### 4. **Fazer Login**
- Email: `admin@zeps.com`
- Senha: `123456`

### 5. **Monitorar Logs**

**Frontend Console (F12 → Console):**
```
🔓 Tentando login em: http://localhost:3001/api/auth/login
📧 Email: admin@zeps.com
📡 Resposta recebida - Status: 200 StatusText: OK
📦 Dados parseados: {user: {...}, token: "eyJ..."}
✅ Login bem-sucedido! Token: eyJhbGc...
```

**Backend Terminal:**
```
🔓 === LOGIN REQUEST === 
📧 Email recebido: admin@zeps.com
🔑 Senha recebida: ✓ (mascarada)
📍 IP do cliente: ::1
📊 [DB] Procurando email: "admin@zeps.com" entre 7 usuários
✅ [DB] Usuário encontrado: Administrador
✅ [auth.js] Senha correta!
✅ Retornando token para usuário: Administrador
```

---

## 🌐 TESTE EM PRODUÇÃO (NETLIFY)

### ⚠️ IMPORTANTE: Configurar VITE_API_URL

**Problema:** Netlify não pode acessar `localhost:3001` local

**Solução:** Você precisa:
1. Hospedar o backend em um servidor público (Render, Railway, DigitalOcean, etc.)
2. Configurar a variável de ambiente no Netlify

### Passos:

#### 1. **Deploy Backend em Servidor Público**

**Opção A - Render.com (Recomendado)**
```bash
npm i -g render-cli
# Seguir instruções
```

**Opção B - Railway.dev**
```bash
npx railway up
```

**Opção C - Vercel**
```bash
npx vercel --prod
```

Depois de fazer deploy, você terá uma URL como:
- `https://zeps-api.onrender.com`
- `https://zeps-api.railway.app`
- `https://zeps-api.vercel.app`

#### 2. **Configurar Variável no Netlify**

1. Acesse: https://app.netlify.com/sites/zeps/settings/env
2. Clique em **Add environment variable**
3. Configure:
   ```
   Variable name: VITE_API_URL
   Value: https://seu-backend-url.com
   ```
4. Clique em **Add and redeploy**

#### 3. **Acesse https://zeps.netlify.app**

DevTools Console deve mostrar:
```
🔧 API_BASE configurada para: https://seu-backend-url.com
📱 Modo: production
🌍 Origin: https://zeps.netlify.app
🌐 Hostname: zeps.netlify.app
✅ VITE_API_URL definida: https://seu-backend-url.com
```

#### 4. **Fazer Login**
- Email: `admin@zeps.com`
- Senha: `123456`

---

## 🐛 TROUBLESHOOTING

### ❌ "Servidor retornou HTML em vez de JSON"
**Causa:** Backend não está rodando ou rota não existe
**Solução:** 
1. Verifique se `npm start` está rodando
2. Acesse `http://localhost:3001/api/health` no navegador
3. Deve retornar: `{status: "ok"}`

### ❌ "Email não encontrado"
**Causa:** Usuário não existe no banco
**Solução:** Execute:
```bash
node server/init-db-test.js
```

### ❌ "Senha incorreta"
**Causa:** Senha enviada não bate
**Solução:** Verifique se digitou `123456` corretamente

### ❌ "Token não retornado"
**Causa:** Backend não gerou token
**Solução:** Verifique logs do backend, procure por erros

### ❌ CORS Error em Produção
**Causa:** VITE_API_URL não configurada
**Solução:** Siga passos de **Teste em Produção**

### ❌ 404 ao acessar Backend
**Causa:** URL do backend incorreta
**Solução:** Verifique `VITE_API_URL` e certifique-se que backend está rodando

---

## 📋 ARQUIVOS MODIFICADOS

### Backend
- ✅ `server/index.js` - Rota POST /api/auth/login com logging
- ✅ `server/auth.js` - loginUser() com logs detalhados
- ✅ `server/database.js` - getUserByEmail() com logs
- ✅ `server/database.json` - Usuários admin@zeps.com e teste@zeps.com adicionados
- ✅ `server/init-db-test.js` - Script para inicializar DB com usuários de teste

### Frontend
- ✅ `client/src/api.js` - API_BASE com modo produção configurável
- ✅ `client/src/components/Login.jsx` - handleLogin() com logging completo
- ✅ `package.json` - Main: "server/index.js", scripts corretos

### Removidos
- ❌ `backend-zeps/server.js` - Backend antigo deletado

---

## ✨ PRÓXIMOS PASSOS

1. **Testar Localmente:**
   ```bash
   npm start                    # Backend
   npm run dev (client)         # Frontend
   ```

2. **Deploy Backend:**
   - Escolha Render, Railway ou Vercel
   - Configure CORS para aceitar zeps.netlify.app
   - Obtenha URL pública

3. **Configurar Netlify:**
   - Adicione VITE_API_URL em Environment Variables
   - Trigger rebuild/redeploy

4. **Testar em Produção:**
   - Abra https://zeps.netlify.app
   - Verifique console (F12)
   - Faça login com admin@zeps.com / 123456

---

## 📞 SUPORTE

Se encontrar problemas:
1. Verifique console (F12)
2. Verifique terminal do backend
3. Verifique VITE_API_URL
4. Verifique se usuário existe no banco
5. Verifique CORS no backend
