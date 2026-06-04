import { useState } from 'react'
import '../styles/Profile.css'

function Profile({ currentUser, socket }) {
  const [editMode, setEditMode] = useState(null)
  const [showOptions, setShowOptions] = useState(false)
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '+55 (11) 99999-9999',
    bio: currentUser?.bio || 'Ativo agora',
    status: 'online'
  })

  const handleEditStart = (field) => {
    setEditMode(field)
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveField = (field) => {
    setEditMode(null)
    socket?.emit('update-profile', formData)
  }

  return (
    <div className="profile-container">
      {/* Header */}
      <div className="profile-header">
        <h2>Perfil</h2>
        <button className="more-btn" onClick={() => setShowOptions(!showOptions)}>
          ⋮
        </button>
      </div>

      {/* Avatar Section */}
      <div className="profile-avatar-section">
        <div className="avatar-large-container">
          <div className="avatar-gradient-bg" style={{
            background: currentUser?.avatarGradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}>
            {currentUser?.photoUrl || currentUser?.photo ? (
              <img src={currentUser.photoUrl || currentUser.photo} alt={currentUser?.name || 'Avatar'} className="profile-photo-large" />
            ) : (
              <span className="avatar-large-icon">{currentUser?.avatar || '👤'}</span>
            )}
          </div>
        </div>
        
        {/* Status Online */}
        <div className="status-indicator">
          <div className="status-dot online"></div>
          <span>Ativo agora</span>
        </div>
      </div>

      {/* User Info */}
      <div className="profile-info-section">
        <h3>{currentUser?.name || 'Usuário'}</h3>
        <p className="account-type">
          {currentUser?.accountType === 'empresarial' ? '🏢 Conta Empresarial' : '👤 Conta Pessoal'}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="action-btn primary">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
          <span>Chamada</span>
        </button>
        <button className="action-btn primary">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
          <span>Vídeo</span>
        </button>
        <button className="action-btn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8l-2 2v-16h14v14z"/>
          </svg>
          <span>Mensagem</span>
        </button>
      </div>

      {/* Divider */}
      <div className="profile-divider"></div>

      {/* Contact Info */}
      <div className="profile-section">
        <h4 className="section-title">Informações de Contato</h4>
        
        <div className="info-item">
          <span className="info-label">📧 Email</span>
          <span className="info-value">{currentUser?.email}</span>
        </div>

        <div className="info-item">
          <span className="info-label">📱 Telefone</span>
          <span className="info-value">{formData.phone}</span>
        </div>

        <div className="info-item">
          <span className="info-label">💬 Bio</span>
          <span className="info-value">{formData.bio}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="profile-divider"></div>

      {/* Options */}
      <div className="profile-section">
        <h4 className="section-title">Opções</h4>
        
        <button className="option-item">
          <span className="option-icon">📌</span>
          <span className="option-text">Fixar no início</span>
        </button>

        <button className="option-item">
          <span className="option-icon">🔕</span>
          <span className="option-text">Silenciar notificações</span>
        </button>

        <button className="option-item danger">
          <span className="option-icon">🚫</span>
          <span className="option-text">Bloquear contato</span>
        </button>

        <button className="option-item danger">
          <span className="option-icon">🗑️</span>
          <span className="option-text">Deletar contato</span>
        </button>
      </div>
    </div>
  )
}

export default Profile
