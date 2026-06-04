# 🚀 INICIAR ZEPS - GUIA RÁPIDO

## ⚡ Forma Mais Rápida (1 clique)

Duplo clique em:
```
INICIAR_ZEPS.bat
```

**Pronto!** Deixe os terminais abertos e acesse: http://localhost:5173

---

## 📝 Alternativa: Manual (Mais Controle)

### Terminal 1 - Servidor
```bash
cd server
npm install
npm run dev
```

Você verá:
```
✅ Servidor rodando em http://localhost:3001
```

### Terminal 2 - Cliente  
```bash
cd client
npm install
npm run dev
```

Você verá:
```
Local: http://localhost:5173
```

### Abrir no Navegador
```
http://localhost:5173
```

---

## 👥 Credenciais de Teste

Escolha uma para fazer login:

| Email | Senha | Nome | Avatar |
|-------|-------|------|--------|
| maria@email.com | 123456 | Maria Silva | 👩 |
| joao@email.com | 123456 | João Santos | 👨 |
| ana@email.com | 123456 | Ana Costa | 👩‍🦰 |

---

## 🧪 Teste Recomendado

### 1️⃣ Login
- Faça login com `maria@email.com / 123456`

### 2️⃣ Enviar Mensagem
- Clique em "João Santos" na sidebar
- Digite: "Oi! Tudo bem?"
- Clique em ✓

### 3️⃣ Chat em Tempo Real (Melhor com 2 abas)
- **Aba 1**: Login com Maria (maria@email.com)
- **Aba 2**: Login com João (joao@email.com)
- **Aba 1**: Envie mensagem para João
- **Aba 2**: Veja mensagem chegar em tempo real! 🎉

### 4️⃣ Testar Emojis
- Clique no botão 😊 na conversa
- Escolha um emoji
- Envie a mensagem

---

## ✨ Funcionalidades Disponíveis

✅ Chat em tempo real  
✅ Login e registro  
✅ Lista de contatos  
✅ Envio de mensagens  
✅ Emojis no chat  
✅ Histórico de mensagens  
✅ Indicador de digitação  
✅ Design WhatsApp  

---

## 🆘 Se Algo Não Funcionar

### Erro: "Não consegue conectar"
```bash
# Verificar se servidor está rodando
cd server
npm run dev
```

### Erro: "Porta em uso"
```bash
# Fechar outras instâncias
taskkill /F /IM node.exe
```

### Limpar Cache
```bash
# Deletar node_modules
cd client
rmdir /s /q node_modules
npm install
```

---

## 📞 Estrutura do Projeto

```
ZEPS/
├── server/           (Backend - Node.js)
│   └── index.js      (Servidor principal)
├── client/           (Frontend - React)
│   └── src/          (Código React)
├── INICIAR_ZEPS.bat  (⭐ Usar isto)
└── README.md         (Este arquivo)
```

---

## 🎯 Próximos Passos

1. **Explore a interface** - Familiarize-se com o design
2. **Teste com múltiplos usuários** - Abra 2 abas e converse
3. **Use emojis** - Clique no botão 😊
4. **Leia a documentação** - Veja `GUIA_FINAL_COMPLETO.md` para mais info

---

## ⭐ Dicas Profissionais

- **HMR Ativo**: Mudanças no código aparecem automaticamente
- **Console**: F12 para ver logs e erros
- **DevTools**: Teste responsividade (F12 → Toggle device)
- **WebSockets**: Conexão real-time e instantânea

---

## ✅ Status: Pronto para Usar!

**Desenvolvido com ❤️ em React + Node.js + Socket.io**

Data: Fevereiro 2026  
Versão: 1.0.0  
Status: ✅ 100% Funcional
