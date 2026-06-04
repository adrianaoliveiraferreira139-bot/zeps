import { useState } from 'react'
import '../styles/JoinChat.css'

function JoinChat({ onJoin, isConnected, onRegisterClick, onLoginClick }) {
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState('👨‍💼')

  const avatars = ['👨‍💼', '👩‍💼', '👨‍🔬', '👩‍🔬', '👨‍🎓', '👩‍🎓', '👨‍🎨', '👩‍🎨']

  const handleJoin = (e) => {
    e.preventDefault()
    if (name.trim()) {
      onJoin({ name: name.trim(), avatar })
    }
  }

  return (
    <div className="join-container">
      <div className="join-card">
        <div className="join-header">
          <h1>💬 ZEPS</h1>
          <p>Conecte-se com seus amigos</p>
        </div>

        {!isConnected && (
          <div className="connection-warning">
            ⚠️ Aguardando conexão com o servidor...
          </div>
        )}

        <form onSubmit={handleJoin} className="join-form">
          <div className="form-group">
            <label>Escolha seu avatar:</label>
            <div className="avatar-grid">
              {avatars.map(av => (
                <button
                  key={av}
                  type="button"
                  className={`avatar-btn ${avatar === av ? 'active' : ''}`}
                  onClick={() => setAvatar(av)}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Seu nome:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome..."
              maxLength="20"
              autoFocus
            />
          </div>

          <button 
            type="submit" 
            className="join-btn"
            disabled={!name.trim()}
          >
            Entrar no Chat ➜
          </button>

          <div className="auth-buttons">
            <button 
              type="button"
              className="register-btn"
              onClick={onRegisterClick}
            >
              Criar Conta ✨
            </button>
            <button 
              type="button"
              className="login-btn"
              onClick={onLoginClick}
            >
              Já tenho conta 🔐
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default JoinChat
