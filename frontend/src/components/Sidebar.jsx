import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function Sidebar({ open, onClose }) {
  const [sessions, setSessions] = useState([])

  useEffect(() => {
    if (open) {
      api.getSessions().then(data => setSessions(data.sessions || [])).catch(() => {})
    }
  }, [open])

  const handleDelete = async (id) => {
    await api.deleteSession(id)
    setSessions(prev => prev.filter(s => s.id !== id))
  }

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>💬 ChatterAI</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <nav className="sidebar-nav">
          <Link to="/" onClick={onClose}>🏠 Home</Link>
          <Link to="/browse" onClick={onClose}>🔍 Browse Characters</Link>
          <Link to="/create" onClick={onClose}>➕ Create Character</Link>
        </nav>

        <div className="sidebar-section">
          <h3>Recent Chats</h3>
          {sessions.length === 0 ? (
            <p className="sidebar-empty">No chats yet</p>
          ) : (
            <ul className="session-list">
              {sessions.map(session => (
                <li key={session.id} className="session-item">
                  <Link to={`/session/${session.id}`} onClick={onClose}>
                    <span className="session-title">{session.title}</span>
                    <span className="session-meta">{session.message_count} msgs</span>
                  </Link>
                  <button className="delete-btn-sm" onClick={(e) => { e.stopPropagation(); handleDelete(session.id) }}>🗑</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  )
}
