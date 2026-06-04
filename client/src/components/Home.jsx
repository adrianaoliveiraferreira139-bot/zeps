import '../styles/Home.css'

export default function Home({ user, activeTab }) {
  const renderContent = () => {
    if (activeTab === 'chats') {
      return (
        <div className="home-content">
          <div className="welcome-icon-large">💬</div>
          <h2>Bem-vindo ao ZEPS!</h2>
          <p className="subtitle">Clique em um contato para começar a conversar</p>
          
          <div className="features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span className="feature-text">Mensagens em tempo real</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span className="feature-text">Emojis para expressar emoções</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span className="feature-text">Indicador de digitação</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span className="feature-text">Histórico de mensagens</span>
            </div>
          </div>
        </div>
      )
    }

    if (activeTab === 'calls') {
      return (
        <div className="home-content">
          <div className="welcome-icon-large">☎️</div>
          <h2>Chamadas</h2>
          <p className="subtitle">Recursos de chamadas de voz e vídeo em breve</p>
        </div>
      )
    }

    if (activeTab === 'status') {
      return (
        <div className="home-content">
          <div className="welcome-icon-large">📸</div>
          <h2>Status</h2>
          <p className="subtitle">Compartilhe momentos que desaparecem em 24h</p>
        </div>
      )
    }

    if (activeTab === 'communities') {
      return (
        <div className="home-content">
          <div className="welcome-icon-large">👥</div>
          <h2>Comunidades</h2>
          <p className="subtitle">Crie e gerencie comunidades com seus amigos</p>
        </div>
      )
    }
  }

  return (
    <div className="home-container">
      {renderContent()}
    </div>
  )
}
