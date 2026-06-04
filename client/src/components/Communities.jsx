import { useState } from 'react'
import '../styles/Communities.css'

export default function Communities() {
  const [communities] = useState([
    {
      id: 1,
      name: 'Tech Enthusiasts',
      avatar: '💻',
      members: '2,453 members',
      description: 'A place for tech lovers'
    },
    {
      id: 2,
      name: 'Photography Club',
      avatar: '📸',
      members: '1,892 members',
      description: 'Share your best shots'
    },
    {
      id: 3,
      name: 'Gaming Squad',
      avatar: '🎮',
      members: '5,234 members',
      description: 'Gamers unite!'
    }
  ])

  return (
    <div className="communities-container">
      <div className="communities-list">
        {communities.length === 0 ? (
          <div className="empty-state">
            <p>No communities yet</p>
            <button className="create-btn">Create a Community</button>
          </div>
        ) : (
          communities.map(community => (
            <div key={community.id} className="community-item">
              <div className="community-avatar">{community.avatar}</div>
              <div className="community-content">
                <h3>{community.name}</h3>
                <p className="members">{community.members}</p>
                <p className="description">{community.description}</p>
              </div>
              <button className="join-btn">Join</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
