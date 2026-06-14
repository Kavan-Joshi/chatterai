import { Link } from 'react-router-dom'

export default function CharacterCard({ character }) {
  const hasImage = character.avatar_url && character.avatar_url.length > 5

  return (
    <Link to={`/chat/${character.id}`} className="character-card">
      <div className="card-avatar">
        {hasImage ? (
          <img src={character.avatar_url} alt={character.name} className="card-avatar-img" />
        ) : (
          <span className="card-avatar-emoji">{character.avatar || '🤖'}</span>
        )}
      </div>
      <div className="card-info">
        <div className="card-name">{character.name}</div>
        <div className="card-tagline">{character.tagline}</div>
        <div className="card-meta">
          <span className="card-category">{character.category}</span>
        </div>
      </div>
    </Link>
  )
}
