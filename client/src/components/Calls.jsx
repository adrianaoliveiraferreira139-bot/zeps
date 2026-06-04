import { useState } from 'react'
import '../styles/Calls.css'

export default function Calls() {
  const [calls] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: '👩‍💼',
      type: 'incoming',
      time: '2:30 PM',
      duration: '5m 23s'
    },
    {
      id: 2,
      name: 'Mike Wilson',
      avatar: '👨‍💼',
      type: 'outgoing',
      time: '1:15 PM',
      duration: '2m 10s'
    },
    {
      id: 3,
      name: 'Emily Davis',
      avatar: '👩‍🔬',
      type: 'incoming',
      time: 'Yesterday',
      duration: '15m 30s'
    },
    {
      id: 4,
      name: 'Alex Brown',
      avatar: '👨‍🎨',
      type: 'outgoing',
      time: 'Monday',
      duration: '1m 45s'
    }
  ])

  return (
    <div className="calls-container">
      <div className="calls-list">
        {calls.length === 0 ? (
          <div className="empty-state">
            <p>No calls yet</p>
          </div>
        ) : (
          calls.map(call => (
            <div key={call.id} className="call-item">
              <div className="call-avatar">{call.avatar}</div>
              <div className="call-content">
                <h3>{call.name}</h3>
                <p>{call.type === 'incoming' ? '📥 Incoming' : '📤 Outgoing'} • {call.duration}</p>
              </div>
              <div className="call-actions">
                <span className="call-time">{call.time}</span>
                <button className="call-btn" title="Call">📞</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
