# 🎮 GUIA RÁPIDO: COMO USAR O WHATSAPP ZEPS

## 🚀 COMEÇAR A USAR

1. **Abrir a aplicação**
   - Acesse: http://localhost:5173
   - Você verá a tela inicial

2. **Fazer Login**
   - Clique em "Entrar"
   - Use um dos usuários de teste:
     - Email: `maria@email.com` | Senha: `123456`
     - Email: `joao@email.com` | Senha: `123456`
     - Email: `ana@email.com` | Senha: `123456`

3. **Conversar**
   - Na sidebar esquerda, veja a lista de contatos
   - Clique em um contato para iniciar/continuar o chat
   - Digite sua mensagem e pressione Enter ou clique em ✓

## 💬 TESTAR EM TEMPO REAL

Para testar o chat em tempo real:

1. Abra **duas abas/janelas** do navegador
2. Na aba 1: Faça login com `maria@email.com`
3. Na aba 2: Faça login com `joao@email.com`
4. Em ambas as abas clique no contato para ativar o chat
5. Envie mensagens de uma para outra
6. Veja as mensagens aparecerem em TEMPO REAL! 🎉

## 🎨 INTERFACE

### Header do Chat
- **Nome do contato** no topo
- **Ícone de busca** (🔍)
- **Menu** (⋮)

### Sidebar (Esquerda)
- **Logo ZEPS** com ícones do menu
- **Seu perfil** (nome e status)
- **Lista de contatos** com status online
- Clique em um contato para conversar

### Área de Chat
- **Mensagens** com timestamps
  - Suas mensagens: Azul (#d4e6f1)
  - Mensagens dos outros: Branco
- **Input** na base com botão de envio (✓)

## 📲 FUNCIONALIDADES

### Login/Registro
- ✅ Fazer login com email/senha
- ✅ Criar novo usuário (Registrar)
- ✅ Validação de formulários

### Chat
- ✅ Enviar/receber mensagens
- ✅ Ver histórico de conversas
- ✅ Timestamps em cada mensagem
- ✅ Indicador de online

### Perfil
- ✅ Ver informações do usuário
- ✅ Editar perfil
- ✅ Alterar avatar/foto

### Configurações
- ✅ Acessar configurações
- ✅ Ver informações da aplicação

## ⌨️ ATALHOS ÚTEIS

| Atalho | O que faz |
|--------|-----------|
| `Enter` | Enviar mensagem |
| `F5` | Recarregar página |
| `F12` | Abrir DevTools |
| `CTRL+SHIFT+R` | Hard refresh |
| `CTRL+C` | Parar servidor (no terminal) |

## 🐛 PROBLEMAS COMUNS

### "Ninguém online agora"
- ✅ Faça login em outra aba/navegador
- ✅ Verifique se ambos os usuários estão logados
- ✅ Recarregue a página

### Mensagens não chegam
- ✅ Verifique console (F12)
- ✅ Certifique-se que o servidor está rodando
- ✅ Recarregue a página
- ✅ Verifique se há erro de CORS

### Chat não aparece
- ✅ Clique em um contato
- ✅ Se não houver contatos, abra outra aba e faça login

### "Erro ao conectar"
- ✅ Verifique se http://localhost:3001 está acessível
- ✅ Verifique firewall
- ✅ Reinicie o servidor (`npm run server`)

## 📊 VISUALIZAR DADOS

### Ver mensagens no banco de dados
Arquivo: `server/database.json`
- Contém todos os usuários
- Contém todo o histórico de mensagens

### Ver logs do servidor
Terminal do servidor mostra eventos em tempo real

### Ver requisições de rede
1. Abra DevTools (F12)
2. Vá para aba "Network"
3. Veja requisições HTTP e WebSocket

## 🎯 EXEMPLO COMPLETO DE USO

```
1. Terminal 1: npm run server
   (aguarde "Servidor rodando em http://localhost:3001")

2. Terminal 2: npm run client
   (aguarde "VITE v4.5.14 ready in...")

3. Navegador: http://localhost:5173

4. Tela 1: Login com maria@email.com / 123456
   Tela 2: Login com joao@email.com / 123456

5. Tela 1: Clique em "João Santos"
   Tela 2: Clique em "Maria Silva"

6. Tela 1: Digite "Oi João!" e pressione Enter

7. Veja a mensagem aparecer em tempo real em Tela 2!

8. Tela 2: Responda e veja em Tela 1!
```

## 🎨 PERSONALIZAR

### Mudar cores
Edite: `client/src/index.css`
```css
:root {
  --primary: #00a884;  /* Cor verde/azul */
  --primary-dark: #008072;  /* Cor mais escura */
  /* ... mais cores */
}
```

### Mudar porta do servidor
Edite: `server/index.js`
```javascript
httpServer.listen(3001) // Altere o número
```

### Mudar porta do cliente
Edite: `client/vite.config.js`
```javascript
server: {
  port: 5173  // Altere o número
}
```

## 📚 ESTRUTURA DE DADOS

### Usuário
```json
{
  "id": "user-id",
  "name": "Maria",
  "email": "maria@email.com",
  "password": "hash-da-senha",
  "avatar": "👩",
  "bio": "Olá!",
  "photoUrl": null
}
```

### Mensagem
```json
{
  "id": "msg-id",
  "senderId": "user-id",
  "senderName": "Maria",
  "senderAvatar": "👩",
  "recipientId": "other-user-id",
  "content": "Olá!",
  "timestamp": "2024-01-12T18:00:00",
  "read": false
}
```

## 🚀 PRÓXIMAS MELHORIAS

- [ ] Enviar imagens
- [ ] Buscar mensagens
- [ ] Deletar mensagens
- [ ] Status de digitação
- [ ] Lido/Não lido
- [ ] Grupos
- [ ] Chamadas de voz

## 💡 DICAS

1. **Performance**: O HMR (Hot Module Reload) atualiza mudanças CSS em tempo real sem recarregar

2. **Dados**: Toda conversa é salva em `server/database.json`

3. **WebSockets**: Use DevTools para monitorar conexão WebSocket em realtime

4. **Múltiplos usuários**: Abra várias abas/navegadores para simular múltiplos usuários

5. **Modo Dev**: Vite atualiza automaticamente CSS/JS enquanto você edita

---

**Divirta-se! 🎉**
