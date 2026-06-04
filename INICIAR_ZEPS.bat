@echo off
echo.
echo ╔════════════════════════════════════════════════════════════════════════╗
echo ║                                                                        ║
echo ║               🚀 ZEPS - WhatsApp Clone - Inicializador                ║
echo ║                                                                        ║
echo ║         Versão: 1.0.0  │  Status: ✅ Funcional e Clicável           ║
echo ║                                                                        ║
echo ╚════════════════════════════════════════════════════════════════════════╝
echo.

REM Verificar Node.js
echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js não encontrado! Instale em https://nodejs.org
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js %NODE_VERSION% encontrado

REM Verificar npm
echo [2/4] Verificando npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm não encontrado!
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm %NPM_VERSION% encontrado

REM Instalar dependências
echo.
echo [3/4] Instalando dependências...
echo.

if not exist server\node_modules (
    echo 📦 Instalando dependências do servidor...
    cd server
    call npm install >nul 2>&1
    cd ..
    echo ✅ Dependências do servidor instaladas
)

if not exist client\node_modules (
    echo 📦 Instalando dependências do cliente...
    cd client
    call npm install >nul 2>&1
    cd ..
    echo ✅ Dependências do cliente instaladas
)

REM Iniciar aplicação
echo.
echo [4/4] Iniciando ZEPS...
echo.
echo 🌐 Acessar em: http://localhost:5173
echo 📱 Usar credenciais de teste fornecidas
echo.
echo ════════════════════════════════════════════════════════════════════════
echo.

REM Iniciar servidor e cliente
echo 🔧 Iniciando Servidor Backend (porta 3001)...
start "ZEPS-Server" cmd /k "cd server && npm run dev"

timeout /t 2 >nul

echo 🎨 Iniciando Frontend (porta 5173)...
start "ZEPS-Frontend" cmd /k "cd client && npm run dev"

echo.
echo ✅ ZEPS iniciado com sucesso!
echo.
echo 📝 Dados de teste:
echo    • maria@email.com / 123456
echo    • joao@email.com / 123456
echo    • ana@email.com / 123456
echo.
echo 💡 Dicas:
echo    • Abra 2 abas do navegador para testar chat em tempo real
echo    • Clique nos contatos para abrir conversa
echo    • Use o emoji picker para enviar emojis
echo.
echo ════════════════════════════════════════════════════════════════════════
echo.
echo Pressione Ctrl+C nos terminais para parar a aplicação
echo.
pause
