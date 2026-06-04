const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// ROTA TESTE
app.get('/', (req, res) => {
  res.send('ZEPS API rodando 🚀')
})

// LOGIN
app.post('/login', (req, res) => {
  const { email, password } = req.body

  if (email === 'admin@zeps.com' && password === '123456') {
    return res.json({ success: true })
  }

  res.status(401).json({ success: false })
})

app.listen(3001, () => {
  console.log('🔥 API rodando em http://127.0.0.1:3001')
})