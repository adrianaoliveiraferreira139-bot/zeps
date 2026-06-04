import { useState, useEffect } from 'react'
import './App.css'

// Componentes
const Login = ({ onLogin }) => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>🔐 Login</h1>
    <input type="email" placeholder="Email" />
    <input type="password" placeholder="Senha" />
    <button onClick={() => onLogin({ id: 1, name: 'Maria', avatar: '👩' })}>
      Login
    </button>
  </div>
)

const Home = ({ currentUser, onLogout }) => (
  <div style={{ padding: '20px' }}>
    <h1>💬 WhatsApp ZEPS</h1>
    <p>Bem-vindo {currentUser.name}!</p>
    <button onClick={onLogout}>Logout</button>
  </div>
)

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoadingAuth, setIsLoadingAuth] = useState(false)

  useEffect(() => {
    // Verificar autenticação
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser))
      } catch (e) {
        console.error('Erro ao carregar usuário:', e)
      }
    }
  }, [])

  const handleLogin = (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user))
    setCurrentUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('authToken')
    setCurrentUser(null)
  }

  if (isLoadingAuth) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontSize: '18px'
      }}>
        Carregando...
      </div>
    )
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />
  }

  return <Home currentUser={currentUser} onLogout={handleLogout} />
}

export default App
