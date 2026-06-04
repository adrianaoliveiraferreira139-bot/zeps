import { useState, useEffect } from 'react'
import '../styles/WhatsAppMain.css'
import ProfileView from './ProfileView'
import Home from './Home'
import Stories from './Stories'
import ChatWindow from './ChatWindow'
import { API_BASE } from '../api'

// Ícones SVG modernos
const ModernIcons = {
  Chat: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8l-2 2v-16h14v14z"/>
    </svg>
  ),
  Call: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
    </svg>
  ),
  Camera: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
    </svg>
  ),
  Status: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
  Community: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
  ),
  Message: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8l-2 2v-16h14v14z"/>
    </svg>
  ),
  Menu: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
    </svg>
  ),
  Settings: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.64l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.09-.47 0-.59.22L2.74 8.87c-.12.22-.07.5.12.64l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.64l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.5-.12-.64l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
    </svg>
  )
}

export default function WhatsAppMain({ user, onLogout, onUpdateUser }) {
  const [activeTab, setActiveTab] = useState('chats')
  const [showProfile, setShowProfile] = useState(false)
  const [profileUser, setProfileUser] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [contacts, setContacts] = useState([])
  const [contactLoading, setContactLoading] = useState(false)


  useEffect(() => {
    const controller = new AbortController()

    const loadContacts = async () => {
      if (!user?.id) return
      setContactLoading(true)
      try {
        const searchQuery = searchTerm.trim()
        const url = `${API_BASE}/api/users?excludeId=${user.id}${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ''}`
        const response = await fetch(url, { signal: controller.signal })
        const data = await response.json()
        setContacts(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Erro ao carregar contatos:', error)
        }
      } finally {
        setContactLoading(false)
      }
    }

    loadContacts()
    return () => controller.abort()
  }, [searchTerm, user?.id])

  useEffect(() => {
    const controller = new AbortController()

    const loadConversation = async () => {
      if (!selectedChat || !user?.id) {
        setMessages([])
        return
      }

      try {
        const response = await fetch(`${API_BASE}/api/conversations?userId=${user.id}&contactId=${selectedChat.id}`, { signal: controller.signal })
        const data = await response.json()
        setMessages(data.data || [])
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Erro ao carregar conversa:', error)
        }
      }
    }

    loadConversation()
    return () => controller.abort()
  }, [selectedChat, user?.id])

  const [calls] = useState([
    { id: 1, name: 'Maria Silva', avatar: '👩', type: 'incoming', time: '14:24' },
    { id: 2, name: 'João Santos', avatar: '👨', type: 'outgoing', time: '13:22' },
  ])

  const handleSendMessage = async (message) => {
    if (!selectedChat || !user?.id) return

    const isObject = typeof message === 'object' && message !== null
    const payload = {
      senderId: user.id,
      receiverId: selectedChat.id,
      senderName: user.name,
      receiverName: selectedChat.name,
      senderAvatar: user.avatar,
      receiverAvatar: selectedChat.avatar,
      content: isObject ? (message.content || '') : message,
      mediaUrl: isObject ? message.mediaUrl : undefined,
      mediaType: isObject ? message.mediaType : undefined,
      fileName: isObject ? message.fileName : undefined,
      fileSize: isObject ? message.fileSize : undefined,
      status: 'sent'
    }

    try {
      const response = await fetch(`${API_BASE}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const savedMessage = await response.json()

      setMessages(prev => [...prev, savedMessage])
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
    }
  }

  const handleTyping = (_isTyping) => {
    if (!selectedChat) return
  }

  const filteredContacts = contacts.filter(contact => {
    if (!searchTerm.trim()) return true
    const term = searchTerm.toLowerCase()
    return (
      contact.name?.toLowerCase().includes(term) ||
      contact.email?.toLowerCase().includes(term)
    )
  })

  if (showProfile) {
    return <ProfileView user={profileUser || user} viewer={user} onBack={() => { setShowProfile(false); setProfileUser(null) }} onLogout={onLogout} onUpdateUser={onUpdateUser} />
  }

  if (selectedChat) {
    return (
      <ChatWindow
        messages={messages}
        currentUser={user}
        selectedContact={selectedChat}
        onSendMessage={handleSendMessage}
        onTyping={handleTyping}
        onBack={() => {
          setSelectedChat(null)
          setMessages([])
        }}
      />
    )
  }

  if (showProfile) {
    return <ProfileView user={user} onBack={() => setShowProfile(false)} onLogout={onLogout} onUpdateUser={onUpdateUser} />
  }

  const renderContent = () => {
    if (activeTab === 'chats') {
      return (
        <div className="content-area">
          <div className="chats-container">
            {filteredContacts.length ? filteredContacts.map(contact => (
              <div 
                key={contact.id} 
                className="chat-item"
                onClick={() => setSelectedChat(contact)}
                style={{ cursor: 'pointer' }}
              >
                <div className="chat-left">
                  <div className="chat-avatar" onClick={(e) => { e.stopPropagation(); setProfileUser(contact); setShowProfile(true); }}>
                    {contact.photoUrl ? (
                      <img src={contact.photoUrl} alt={contact.name || 'Contato'} />
                    ) : (
                      contact.avatar || '👤'
                    )}
                  </div>
                  <div className="chat-info">
                    <div className="chat-name">{contact.name}</div>
                    <div className="chat-message">{contact.email}</div>
                    <div className="chat-email">{contact.accountType || 'Cliente'}</div>
                  </div>
                </div>
                <div className="chat-right">
                  <span className="chat-time">{contact.createdAt ? new Date(contact.createdAt).toLocaleDateString('pt-BR') : ''}</span>
                </div>
              </div>
            )) : (
              <div className="content-area empty-state">
                <div className="empty-icon">
                  <ModernIcons.Message />
                </div>
                <p>Nenhum usuário encontrado. Tente por nome ou email.</p>
              </div>
            )}
          </div>
        </div>
      )
    }

    if (activeTab === 'calls') {
      return (
        <div className="content-area">
          <div className="calls-container">
            {calls.map(call => (
              <div key={call.id} className="call-item">
                <div className="call-left">
                  <div className="call-avatar">{call.avatar}</div>
                  <div className="call-info">
                    <div className="call-name">{call.name}</div>
                    <div className="call-type">
                      {call.type === 'incoming' ? (
                        <>📥 Recebida</>
                      ) : (
                        <>📤 Enviada</>
                      )}
                    </div>
                  </div>
                </div>
                <button className="call-action">
                  <ModernIcons.Call />
                </button>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (activeTab === 'status') {
      return (
        <div className="content-area">
          <Stories currentUser={user} onBack={() => setActiveTab('chats')} />
        </div>
      )
    }

    if (activeTab === 'communities') {
      return (
        <div className="content-area empty-state">
          <div className="empty-icon">
            <ModernIcons.Community />
          </div>
          <p>Nenhuma comunidade</p>
        </div>
      )
    }
  }

  return (
    <div className="zeps-container">
      {/* Sidebar */}
      <div className="zeps-sidebar">
        {/* Header */}
        <div className="sidebar-top">
          <div className="title-section">
            <h1>ZEPS</h1>
          </div>
          <div className="header-actions">
            <button className="icon-btn" title="Novo chat">
              <ModernIcons.Message />
            </button>
            <button className="icon-btn" title="Menu">
              <ModernIcons.Menu />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`nav-tab ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => setActiveTab('chats')}
            title="Conversas"
          >
            <ModernIcons.Chat />
          </button>
          <button
            className={`nav-tab ${activeTab === 'calls' ? 'active' : ''}`}
            onClick={() => setActiveTab('calls')}
            title="Chamadas"
          >
            <ModernIcons.Call />
          </button>
          <button
            className={`nav-tab ${activeTab === 'status' ? 'active' : ''}`}
            onClick={() => setActiveTab('status')}
            title="Status"
          >
            <ModernIcons.Status />
          </button>
          <button
            className={`nav-tab ${activeTab === 'communities' ? 'active' : ''}`}
            onClick={() => setActiveTab('communities')}
            title="Comunidades"
          >
            <ModernIcons.Community />
          </button>
        </div>

        {/* Content */}
        {renderContent()}

        {/* Footer Profile */}
        <div className="sidebar-bottom">
          <button
            className="profile-btn"
            onClick={() => setShowProfile(true)}
          >
            <span className="profile-avatar">
              {user?.photoUrl ? (
                <img src={user.photoUrl} alt={user?.name || 'Perfil'} />
              ) : (
                user?.avatar || '👤'
              )}
            </span>
            <span className="profile-text">{user?.name || 'Usuário'}</span>
          </button>
        </div>
      </div>

      {/* Main Area */}
      <div className="zeps-main">
        <Home user={user} activeTab={activeTab} />
      </div>
    </div>
  )
}
