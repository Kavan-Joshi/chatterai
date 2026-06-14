import { useState, useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'

export default function ChatWindow({ messages, onSend, loading, characterAvatar, characterAvatarUrl }) {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => { inputRef.current?.focus() }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || loading) return
    onSend(trimmed)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const hasImage = characterAvatarUrl && characterAvatarUrl.length > 5

  return (
    <div className="chat-window">
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="chat-empty">
            <p>Say something to start the conversation...</p>
          </div>
        )}
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            characterAvatar={characterAvatar}
            characterAvatarUrl={characterAvatarUrl}
          />
        ))}
        {loading && (
          <div className="message assistant">
            <div className="message-avatar">
              {hasImage ? (
                <img src={characterAvatarUrl} alt="" className="avatar-img-sm" />
              ) : (
                characterAvatar || '🤖'
              )}
            </div>
            <div className="message-content typing">
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={loading ? "Thinking..." : "Type a message..."}
          disabled={loading}
          autoFocus
        />
        <button type="submit" className="send-btn" disabled={loading || !input.trim()}>
          ➤
        </button>
      </form>
    </div>
  )
}
