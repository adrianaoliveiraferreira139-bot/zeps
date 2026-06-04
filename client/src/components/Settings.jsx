import { useState } from 'react'
import '../styles/Settings.css'

function Settings({ currentUser, onBack }) {
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    notifications: true,
    sounds: true,
    privacy: 'everyone',
    theme: 'light',
    language: 'pt-BR',
    twoFactor: false
  })

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <div className="settings-container">
      <div className="settings-header">
        <button className="back-btn" onClick={onBack}>← Voltar</button>
        <h1>⚙️ Configurações</h1>
        <div></div>
      </div>

      <div className="settings-tabs">
        <button 
          className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          ⚙️ Geral
        </button>
        <button 
          className={`tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
          onClick={() => setActiveTab('privacy')}
        >
          🔒 Privacidade
        </button>
        <button 
          className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          🔔 Notif.
        </button>
        <button 
          className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          🛡️ Segurança
        </button>
      </div>

      <div className="settings-content">
        {activeTab === 'general' && (
          <div className="settings-section">
            <h2>Configurações Gerais</h2>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Tema</h3>
                <p>Escolha o tema da aplicação</p>
              </div>
              <select 
                value={settings.theme}
                onChange={(e) => handleChange('theme', e.target.value)}
                className="setting-select"
              >
                <option value="light">☀️ Claro</option>
                <option value="dark">🌙 Escuro</option>
                <option value="auto">⚙️ Automático</option>
              </select>
            </div>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Idioma</h3>
                <p>Selecione seu idioma preferido</p>
              </div>
              <select 
                value={settings.language}
                onChange={(e) => handleChange('language', e.target.value)}
                className="setting-select"
              >
                <option value="pt-BR">🇧🇷 Português (Brasil)</option>
                <option value="pt-PT">🇵🇹 Português (Portugal)</option>
                <option value="en-US">🇺🇸 English</option>
                <option value="es-ES">🇪🇸 Español</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="settings-section">
            <h2>Privacidade</h2>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Quem pode me ver?</h3>
                <p>Controle quem pode visualizar seu perfil</p>
              </div>
              <select 
                value={settings.privacy}
                onChange={(e) => handleChange('privacy', e.target.value)}
                className="setting-select"
              >
                <option value="everyone">👥 Todos</option>
                <option value="contacts">📱 Apenas Contatos</option>
                <option value="none">🔒 Ninguém</option>
              </select>
            </div>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Status Online</h3>
                <p>Mostrar quando você está online</p>
              </div>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={true}
                  readOnly
                />
                <span></span>
              </div>
            </div>

            <div className="danger-zone">
              <h3>Zona de Perigo</h3>
              <button className="danger-btn">🗑️ Deletar</button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="settings-section">
            <h2>Notificações</h2>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Notificações</h3>
                <p>Receber notificações de mensagens</p>
              </div>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={settings.notifications}
                  onChange={() => handleToggle('notifications')}
                />
                <span></span>
              </div>
            </div>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Sons</h3>
                <p>Tocar som ao receber mensagens</p>
              </div>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={settings.sounds}
                  onChange={() => handleToggle('sounds')}
                />
                <span></span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="settings-section">
            <h2>Segurança</h2>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Autenticação em Dois Fatores</h3>
                <p>Adicione uma camada extra de segurança</p>
              </div>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={settings.twoFactor}
                  onChange={() => handleToggle('twoFactor')}
                />
                <span></span>
              </div>
            </div>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Alterar Senha</h3>
                <p>Atualize sua senha regularmente</p>
              </div>
              <button className="action-btn">Alterar 🔐</button>
            </div>

            <div className="setting-item">
              <div className="setting-label">
                <h3>Sessões Ativas</h3>
                <p>Gerencie seus dispositivos conectados</p>
              </div>
              <button className="action-btn">Ver 📱</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Settings
