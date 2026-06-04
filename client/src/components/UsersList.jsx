import '../styles/UsersList.css'
import ZepsLogo from './ZepsLogo'

function UsersList({ users, currentUser, onProfileClick, onSettingsClick, onSupportClick, onHomeClick, onStoriesClick }) {
  const onlineUsers = users.filter(u => u.id !== currentUser?.id)

  return (
    <div className="users-sidebar">
      <div className="users-header">
        <ZepsLogo size="small" showText={false} />
        <div className="header-menu">
          <button className="menu-btn" title="Contatos" onClick={onHomeClick}>📇</button>
          <button className="menu-btn" title="Posts" onClick={onStoriesClick}>📸</button>
          <button className="menu-btn" title="Perfil" onClick={onProfileClick}>👤</button>
          <button className="menu-btn" title="Configurações" onClick={onSettingsClick}>⚙️</button>
          <button className="menu-btn" title="Suporte" onClick={onSupportClick}>❔</button>
        </div>
      </div>

      <div className="current-user-info">
        <div className="current-user-card">
          {currentUser?.photoUrl ? (
            <img src={currentUser.photoUrl} alt={currentUser.name} className="user-photo" />
          ) : (
            <span className="user-avatar">{currentUser?.avatar}</span>
          )}
          <div className="user-details">
            <p className="user-name">{currentUser?.name}</p>
            <span className="status-badge online">Você</span>
          </div>
        </div>
      </div>

      <div className="users-list">
        {onlineUsers.length === 0 ? (
          <div className="empty-users">
            <p>😴 Ninguém online agora</p>
            <small>Convide seus amigos para conversar</small>
          </div>
        ) : (
          onlineUsers.map(user => (
            <div key={user.id} className="user-item">
              <span className="user-avatar">{user.avatar}</span>
              <div className="user-details">
                <p className="user-name">{user.name}</p>
                <span className="status-badge online">online</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default UsersList
