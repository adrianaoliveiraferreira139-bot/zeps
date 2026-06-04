Deploy do backend (Render / Railway / Docker)

Resumo rápido
- O backend está em `server/` e usa SQLite. Em produção recomendamos migrar para um DB gerenciado (Postgres/MySQL) porque arquivos SQLite locais não persistem em plataformas serverless.
- Adicionei `server/Dockerfile` para facilitar deploy em Render, Railway, DigitalOcean App Platform, etc.

Opções de deploy recomendadas

1) Render (recomendado rápido)
- Crie um novo Web Service em https://render.com
- Conecte ao seu repositório GitHub e selecione a pasta raíz do projeto
- Escolha "Docker" se quiser usar o `server/Dockerfile` (auto-detecta) ou escolha "Node" e defina o build/start:
  - Build Command: `npm ci --prefix server`
  - Start Command: `node server/index.js`
- Defina Environment Variables no painel do serviço (ex.: `PORT`, `JWT_SECRET`, `DATABASE_URL` para um Postgres remoto)

2) Railway
- Crie novo projeto e conecte o repositório
- Selecione a pasta `server/` como o serviço, ou use o Dockerfile
- Configure variáveis de ambiente no painel Railway

3) Docker (qualquer host que aceite container)
- Build localmente:
  ```bash
  docker build -t zeps-server:latest -f server/Dockerfile .
  docker run -p 3001:3001 -e PORT=3001 zeps-server:latest
  ```
- Para deploy em um registry (Docker Hub / GHCR) e rodar no host:
  ```bash
  docker tag zeps-server:latest youruser/zeps-server:latest
  docker push youruser/zeps-server:latest
  ```

Variáveis de ambiente importantes
- `PORT` — porta do servidor (ex.: 3001)
- `JWT_SECRET` — segredo para tokens JWT
- `DATABASE_URL` — (recomendado) string de conexão para Postgres/MySQL; se usar, atualize `server/database.js` para suportar DB remoto
- `SMTP_*` — credenciais de envio de email, se aplicável

Vercel (frontend)
- No painel do projeto Vercel (onde publiquei o frontend), Defina `VITE_API_URL` em Settings → Environment Variables apontando para a URL pública do backend (ex.: `https://zeps-api.onrender.com`).

Notas sobre SQLite
- Se for manter SQLite, lembre-se que em serviços gerenciados o sistema de arquivos é efêmero. Use um DB gerenciado para produção.

Verificação local
- Para testar o server localmente com Docker:
  ```bash
  docker build -t zeps-server -f server/Dockerfile .
  docker run --rm -p 3001:3001 -e PORT=3001 zeps-server
  # no navegador: http://localhost:3001/api/health
  ```

Posso criar automaticamente um serviço no Render se você me autorizar a acessar sua conta Render (não recomendado via chat). Em vez disso, eu posso gerar o `Dockerfile` (feito) e apoiar passo-a-passo.
 
 Publicar imagem no GitHub Container Registry (opção automática via GitHub Actions)
 - Eu adicionei um workflow em `.github/workflows/build-push-backend-ghcr.yml` que builda a imagem Docker do backend e publica em GHCR quando você fizer push.
 - O workflow usa o `GITHUB_TOKEN` automático — não precisa criar segredos adicionais.
 - Depois que a imagem estiver no GHCR (ex.: `ghcr.io/<seu-user>/zeps-server:latest`), você pode criar um serviço no Render apontando para essa imagem.
 
 Como disparar agora
 - Faça commit/push das mudanças para `main` (ou a branch que você usa):
 ```bash
 git add .github/workflows/build-push-backend-ghcr.yml DEPLOY_BACKEND.md render.yaml docker-compose.yml
 git commit -m "CI: build and publish backend image to GHCR"
 git push origin main
 ```
 
 Permissões GHCR
 - Se o push falhar por permissão, ative GitHub Packages para seu repositório (Settings → Packages) ou gere um Personal Access Token com `write:packages` e configure como `CR_PAT` em GitHub Secrets e ajuste o workflow para usar esse segredo.
 
 Depois do GHCR
 - No Render: crie novo Web Service → Choose 'Image' → selecione GHCR e a imagem `ghcr.io/<owner>/zeps-server:latest` → deploy.
