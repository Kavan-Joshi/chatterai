import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ChatWindow from '../components/ChatWindow'
import RoleplaySetup from '../components/RoleplaySetup'
import { api } from '../services/api'

export default function Chat({ onMenuClick }) {
  const { characterId, sessionId } = useParams()
  const navigate = useNavigate()
  const [character, setCharacter] = useState(null)
  const [messages, setMessages] = useState([])
  const [currentSessionId, setCurrentSessionId] = useState(sessionId || null)
  const [loading, setLoading] = useState(false)
  const [charLoading, setCharLoading] = useState(true)
  const [showRpSetup, setShowRpSetup] = useState(false)
  const [userRoleplay, setUserRoleplay] = useState(null)

  useEffect(() => {
    api.getCharacter(characterId)
      .then(data => setCharacter(data))
      .catch(() => navigate('/'))
      .finally(() => setCharLoading(false))
  }, [characterId, navigate])

  useEffect(() => {
    if (sessionId) {
      api.getSession(sessionId)
        .then(data => {
          setMessages(data.messages || [])
          setCurrentSessionId(data.id)
          if (data.user_roleplay && data.user_roleplay.name) {
            setUserRoleplay(data.user_roleplay)
          }
        })
        .catch(() => {})
    }
  }, [sessionId])

  useEffect(() => {
    if (character && !sessionId) {
      setMessages([{
        id: 'greeting',
        role: 'assistant',
        content: character.greeting,
        timestamp: new Date().toISOString(),
      }])
      setCurrentSessionId(null)
    }
  }, [character, sessionId])

  const handleSend = async (text) => {
    const userMsg = {
      id: `temp-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const result = await api.sendMessage(
        characterId,
        text,
        currentSessionId,
        userRoleplay,
      )
      setCurrentSessionId(result.session_id)
      setMessages(prev => [...prev, result.assistant_message])
      if (!sessionId) {
        navigate(`/chat/${characterId}/${result.session_id}`, { replace: true })
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `Error: ${err.message}. Make sure the AI backend is running.`,
        timestamp: new Date().toISOString(),
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleRpSave = (rpData) => {
    setUserRoleplay(rpData)
  }

  if (charLoading) return <div className="loading">Loading...</div>
  if (!character) return <div className="loading">Character not found</div>

  return (
    <div className="page chat-page">
      <Header
        title={character.name}
        onMenuClick={onMenuClick}
        avatarUrl={character.avatar_url}
        avatarEmoji={character.avatar}
        actions={
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              className={`btn btn-sm ${userRoleplay ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowRpSetup(true)}
            >
              🎭 RP
            </button>
            <button className="btn btn-sm btn-secondary" onClick={() => navigate(`/chat/${characterId}`)}>
              New
            </button>
          </div>
        }
      />
      {userRoleplay && (
        <div className="rp-banner">
          🎭 Playing as <strong>{userRoleplay.name}</strong>
          {userRoleplay.role && <span> — {userRoleplay.role}</span>}
          {userRoleplay.relationship && <span> ({userRoleplay.relationship})</span>}
        </div>
      )}
      <ChatWindow
        messages={messages}
        onSend={handleSend}
        loading={loading}
        characterAvatar={character.avatar}
        characterAvatarUrl={character.avatar_url}
      />
      {showRpSetup && (
        <RoleplaySetup
          onSave={handleRpSave}
          onClose={() => setShowRpSetup(false)}
          initial={userRoleplay}
        />
      )}
    </div>
  )
}
