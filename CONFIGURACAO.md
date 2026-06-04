# WhatsApp ZEPS Clone - Configuração e Uso

## 🎯 Projeto Transformado em WhatsApp Clone

Este projeto foi transformado em um **clone funcional do WhatsApp com tema azul** mantendo toda a funcionalidade original de mensageria em tempo real.

### ✨ Características

- ✅ Chat em tempo real com WebSockets
- ✅ Autenticação de usuários
- ✅ Lista de contatos online
- ✅ Tema azul WhatsApp
- ✅ Interface responsiva
- ✅ Mensagens com timestamp
- ✅ Design moderno com gradientes

### 🎨 Cor Principal (WhatsApp Green/Blue)
- **Cor Primária**: `#00a884` (Verde WhatsApp)
- **Cor Primária Escura**: `#008072` (Verde mais escuro)
- **Fundo de Chat**: `#ece5dd` (Bege WhatsApp)
- **Mensagens Enviadas**: `#d4e6f1` (Azul claro)
- **Mensagens Recebidas**: `#ffffff` (Branco)

## 🚀 Como Rodar

### Opção 1: Rodar Tudo Junto (Desenvolvimento)
```bash
cd c:\Apps\ZEPS
npm run dev
```

Isso vai abrir:
- **Servidor**: `http://localhost:3001`
- **Cliente**: `http://localhost:5173`

### Opção 2: Rodar Separadamente

#### Terminal 1 - Servidor (Backend):
```bash
cd c:\Apps\ZEPS
npm run server
```

#### Terminal 2 - Cliente (Frontend):
```bash
cd c:\Apps\ZEPS
npm run client
```

## 📁 Estrutura do Projeto

```
ZEPS/
├── server/
│   ├── index.js          # Servidor Express + Socket.io
│   ├── auth.js           # Autenticação de usuários
│   ├── database.js       # Gerenciamento de banco dados
│   └── database.json     # Base de dados JSON
├── client/
│   └── src/
│       ├── components/   # Componentes React
│       ├── styles/       # Estilos CSS
│       └── App.jsx       # Componente principal
└── package.json
```

## 👥 Usuários de Teste

O sistema vem com alguns usuários pré-configurados. Você pode:
1. **Registrar novo usuário** na tela de registro
2. **Fazer login** com as credenciais criadas
3. **Conversar** com outros usuários online

## 🔧 Configuração Personalizada

### Mudar Cores
Edite o arquivo `client/src/index.css` na seção `:root` para ajustar as cores primárias.

### Mudar Porta do Servidor
Edite a linha final em `server/index.js`:
```javascript
httpServer.listen(3001, () => console.log('Servidor rodando...'))
```

### Mudar Porta do Cliente
Edite `client/vite.config.js` para ajustar a porta do Vite.

## 📝 Funcionalidades Disponíveis

- ✅ Registro e Login
- ✅ Chat em Tempo Real
- ✅ Lista de Usuários Online
- ✅ Perfil de Usuário
- ✅ Configurações
- ✅ Histórico de Mensagens
- ✅ Interface Mobile-Friendly

## 🐛 Troubleshooting

### Erro de Conexão WebSocket
- Verifique se o servidor está rodando em `localhost:3001`
- Verifique o firewall
- Limpe o cache do navegador

### Mensagens não aparecem
- Verifique se você está conectado
- Recarregue a página
- Verifique o console (F12) para erros

### CORS Error
- O servidor já tem CORS configurado para `http://localhost:5173`
- Se rodar em outro endereço, ajuste em `server/index.js`

## 📦 Dependências Principais

- **Express.js** - Framework backend
- **Socket.io** - WebSockets em tempo real
- **React** - Framework frontend
- **Vite** - Build tool rápido

## 🎉 Pronto para Usar!

A aplicação está totalmente funcional com tema WhatsApp azul/verde. Basta rodar `npm run dev` e começar a usar!
