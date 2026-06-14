export default function MessageBubble({ message, characterAvatar, characterAvatarUrl }) {
  const isUser = message.role === 'user'
  const hasImage = characterAvatarUrl && characterAvatarUrl.length > 5

  return (
    <div className={`message ${isUser ? 'user' : 'assistant'}`}>
      {!isUser && (
        <div className="message-avatar">
          {hasImage ? (
            <img src={characterAvatarUrl} alt="" className="avatar-img-sm" />
          ) : (
            characterAvatar || '🤖'
          )}
        </div>
      )}
      <div className="message-content">
        <p>{message.content}</p>
      </div>
      {isUser && <div className="message-avatar user-avatar">👤</div>}
    </div>
  )
}
