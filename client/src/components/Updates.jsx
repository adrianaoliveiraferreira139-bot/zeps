import { useState } from 'react'
import '../styles/Updates.css'

export default function Updates() {
  const [updates] = useState([
    {
      id: 1,
      name: 'ZEPS Team',
      avatar: '💼',
      status: 'New feature released!',
      time: '5m ago',
      hasViewed: true
    },
    {
      id: 2,
      name: 'John Doe',
      avatar: '👨‍💼',
      status: 'Happy birthday! 🎉',
      time: '1h ago',
      hasViewed: false
    },
    {
      id: 3,
      name: 'Jane Smith',
      avatar: '👩‍💼',
      status: 'Thanks for the update!',
      time: '2h ago',
      hasViewed: false
    }
  ])

  return (
    <div className="updates-container">
      <div className="updates-list">
        {updates.length === 0 ? (
          <div className="empty-state">
            <p>No updates yet</p>
          </div>
        ) : (
          updates.map(update => (
            <div key={update.id} className={`update-item ${!update.hasViewed ? 'unviewed' : ''}`}>
              <div className="update-avatar">{update.avatar}</div>
              <div className="update-content">
                <h3>{update.name}</h3>
                <p>{update.status}</p>
              </div>
              <span className="update-time">{update.time}</span>
              {!update.hasViewed && <div className="unviewed-dot"></div>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
