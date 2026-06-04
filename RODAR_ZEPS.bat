@echo off
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║              Iniciando ZEPS com Logo Colorida                 ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

echo 🚀 Iniciando Servidor Backend (porta 3001)...
start "ZEPS Server" cmd /k "cd server && node index.js"

echo ⏳ Aguardando servidor iniciar...
timeout /t 3 /nobreak

echo 🎨 Iniciando Frontend (porta 5173)...
start "ZEPS Frontend" cmd /k "cd client && npm run dev"

echo.
echo ✅ ZEPS RODANDO!
echo.
echo 🌐 Acesse: http://localhost:5173
echo 📱 Logo colorida e gradiente já está integrada!
echo.
pause
