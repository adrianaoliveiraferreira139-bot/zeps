import express from 'express'
import cors from 'cors'
import db from './database.js'

const app = express()

app.use(cors())
app.use(express.json())

const sanitizeUser = (user) => {
  if (!user) return null
  const { password, ...safeUser } = user
  return safeUser
}

// rota de login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email e senha são obrigatórios' })
  }

  const user = db.getUserByEmail(email)
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Email ou senha inválidos' })
  }

  return res.json({
    token: `token-${user.id}`,
    user: sanitizeUser(user)
  })
})

// rota de registro
app.post('/api/auth/register', (req, res) => {
  const {
    email,
    password,
    name,
    avatarId,
    avatarName,
    accountType,
    birthDate,
    bio,
    photoUrl
  } = req.body

  if (!email || !password || !name) {
    return res.status(400).json({ message: 'Nome, email e senha são obrigatórios' })
  }

  if (db.getUserByEmail(email)) {
    return res.status(409).json({ message: 'Email já cadastrado' })
  }

  const createdUser = db.createUser({
    email: email.toLowerCase(),
    password,
    name,
    avatar: avatarName || '👤',
    avatarId,
    accountType: accountType || 'cliente',
    birthDate,
    bio: bio || 'Ativo agora',
    photoUrl: photoUrl || null,
    businessProducts: [],
    stats: {
      messages: 0,
      followers: 0,
      sales: 0,
      products: 0
    }
  })

  return res.json({
    token: `token-${createdUser.id}`,
    user: sanitizeUser(createdUser)
  })
})

app.put('/api/auth/profile/:id', (req, res) => {
  const { id } = req.params
  const updates = { ...req.body }

  if (!id) {
    return res.status(400).json({ message: 'ID do usuário é obrigatório' })
  }

  delete updates.id
  delete updates.password

  const updatedUser = db.updateUser(id, updates)
  if (!updatedUser) {
    return res.status(404).json({ message: 'Usuário não encontrado' })
  }

  return res.json(sanitizeUser(updatedUser))
})

app.get('/api/auth/user/:id', (req, res) => {
  const user = db.getUserById(req.params.id)
  if (!user) {
    return res.status(404).json({ message: 'Usuário não encontrado' })
  }

  return res.json(sanitizeUser(user))
})

// rota teste
app.get('/api', (req, res) => {
  res.json({ message: 'API funcionando 🚀' })
})

// iniciar servidor
app.listen(3001, () => {
  console.log('Servidor rodando em http://localhost:3001')
})