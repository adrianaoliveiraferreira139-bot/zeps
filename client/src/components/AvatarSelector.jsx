import React, { useState } from 'react'
import '../styles/AvatarSelector.css'

const AVATARS = [
  {
    id: 1,
    name: 'Max',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    icon: '🧑‍💼'
  },
  {
    id: 2,
    name: 'Luna',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    icon: '👩‍🎨'
  },
  {
    id: 3,
    name: 'Alex',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    icon: '🧑‍💻'
  },
  {
    id: 4,
    name: 'Sophia',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    icon: '👩‍🔬'
  },
  {
    id: 5,
    name: 'Noah',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    icon: '🧑‍🎭'
  },
  {
    id: 6,
    name: 'Ava',
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    icon: '👩‍⚖️'
  },
  {
    id: 7,
    name: 'Liam',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    icon: '🧑‍✈️'
  },
  {
    id: 8,
    name: 'Emma',
    gradient: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
    icon: '👩‍🏫'
  },
  {
    id: 9,
    name: 'Oliver',
    gradient: 'linear-gradient(135deg, #2e2e78 0%, #662d91 100%)',
    icon: '🧑‍⚕️'
  },
  {
    id: 10,
    name: 'Mia',
    gradient: 'linear-gradient(135deg, #f761a1 0%, #8c1bab 100%)',
    icon: '👩‍🎤'
  },
  {
    id: 11,
    name: 'Ethan',
    gradient: 'linear-gradient(135deg, #A78BFA 0%, #0099ff 100%)',
    icon: '🧑‍🚀'
  },
  {
    id: 12,
    name: 'Isabella',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    icon: '👩‍💼'
  }
]

// Componente para renderizar um avatar SVG moderno
export const AvatarSVG = ({ avatar, size = 80, selected = false }) => {
  if (!avatar) return null

  return (
    <div 
      className={`avatar-modern-container ${selected ? 'selected' : ''}`}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: avatar.gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Efeito de brilho */}
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
          animation: 'shimmer 3s infinite'
        }}
      />
      
      {/* Ícone do avatar */}
      <span style={{ position: 'relative', zIndex: 2 }}>
        {avatar.icon}
      </span>

      {/* Efeito de borda selecionada */}
      {selected && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '3px solid white',
            boxShadow: '0 0 0 2px #7C3AED',
            animation: 'pulse-border 2s infinite'
          }}
        />
      )}
    </div>
  )
}

export default function AvatarSelector({ onSelectAvatar, selectedAvatarId = null, showPreview = true }) {
  const [selected, setSelected] = useState(selectedAvatarId)

  const handleSelectAvatar = (avatar) => {
    setSelected(avatar.id)
    if (onSelectAvatar) {
      onSelectAvatar(avatar)
    }
  }

  const selectedAvatar = AVATARS.find(a => a.id === selected)

  return (
    <div className="avatar-selector-container">
      {/* Seção de prévia */}
      {showPreview && selectedAvatar && (
        <div className="avatar-preview-section">
          <div className="preview-card">
            <button className="preview-close">×</button>
            <div className="preview-avatar-large">
              <AvatarSVG avatar={selectedAvatar} size={160} />
            </div>
            <h3 className="preview-name">{selectedAvatar.name}</h3>
            <p className="preview-subtitle">Dein Avatar wird automatisiert</p>
            <button className="preview-confirm-btn">
              Profil mit {selectedAvatar.name} erstellen
            </button>
          </div>
        </div>
      )}

      {/* Grid de avatares */}
      <div className="avatars-section">
        <h2 className="avatars-title">Wähle deinen Avatar</h2>
        <div className="avatars-grid">
          {AVATARS.map(avatar => (
            <div
              key={avatar.id}
              className={`avatar-item ${selected === avatar.id ? 'selected' : ''}`}
              onClick={() => handleSelectAvatar(avatar)}
            >
              <div className="avatar-wrapper">
                <AvatarSVG avatar={avatar} size={100} selected={selected === avatar.id} />
              </div>
              <p className="avatar-name">{avatar.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Informações */}
      <div className="avatars-info">
        <div className="info-card">
          <div className="info-icon">👥</div>
          <p>Mehr als 1 Million Nutzer wählen ihren perfekten Avatar</p>
        </div>
      </div>
    </div>
  )
}
