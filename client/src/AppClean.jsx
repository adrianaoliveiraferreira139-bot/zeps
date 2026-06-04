import { useState, useEffect } from 'react'
import { io } from 'socket.io-client'
import { API_BASE } from './api'
import Login from './components/Login'
import './App.css'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken')
        const savedUser = localStorage.getItem('currentUser')

        if (token && savedUser) {
          setCurrentUser(JSON.parse(savedUser))
        } else {
          console.log('Sem autenticação')
        }
      } catch (err) {
        console.error('Erro ao verificar auth:', err)
      } finally {
        setIsLoadingAuth(false)
      }
    }

    checkAuth()
  }, [])

  // Conectar ao socket
  useEffect(() => {
    if (currentUser) {
      const newSocket = io(`${API_BASE}`, {
        reconnectionDelay: 1000,
        reconnection: true,
        reconnectionAttempts: 10,
        transports: ['websocket'],
      })

      newSocket.on('connect', () => {
        console.log('✓ Conectado ao servidor')
        setIsConnected(true)
      })

      newSocket.on('disconnect', () => {
        console.log('✗ Desconectado')
        setIsConnected(false)
      })

      return () => newSocket.close()
    }
  }, [currentUser])

  const handleLogin = (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user))
    localStorage.setItem('authToken', 'dummy-token')
    setCurrentUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('authToken')
    setCurrentUser(null)
  }

  if (isLoadingAuth) {
    return (
      <div className="app-loading">
        <div className="loading-spinner">
          <p>Carregando...</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} isConnected={isConnected} onBackToRegister={() => {}} />
  }

  return (
    <div className="app-container">
      <h1>💬 WhatsApp ZEPS</h1>
      <p>Bem-vindo, {currentUser.name}! {isConnected ? '✓ Conectado' : '✗ Desconectado'}</p>
      <button onClick={handleLogout} style={{ padding: '10px 20px', marginTop: '20px' }}>
        Sair
      </button>
    </div>
  )
}

export default App
