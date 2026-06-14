import { useState, useEffect } from 'react'
import Header from '../components/Header'
import CharacterCard from '../components/CharacterCard'
import { api } from '../services/api'

export default function Home({ onMenuClick }) {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getCharacters()
      .then(data => setCharacters(data || []))
      .catch(() => setCharacters([]))
      .finally(() => setLoading(false))
  }, [])

  const categories = [...new Set(characters.map(c => c.category))]
  const featured = characters.slice(0, 8)

  return (
    <div className="page">
      <Header title="ChatterAI" onMenuClick={onMenuClick} />
      <div className="page-content">
        <div className="hero">
          <h2>Chat with Anyone</h2>
          <p>AI characters that actually talk back. No filters. No limits.</p>
          <div className="hero-actions">
            <a href="/browse" className="btn btn-primary">Start Chatting</a>
          </div>
        </div>

        {categories.map(cat => {
          const chars = characters.filter(c => c.category === cat).slice(0, 8)
          if (chars.length === 0) return null
          return (
            <section key={cat} className="section">
              <h3 className="section-title">{cat}</h3>
              <div className="character-feed">
                {chars.map(char => (
                  <CharacterCard key={char.id} character={char} />
                ))}
              </div>
            </section>
          )
        })}

        {featured.length > 0 && (
          <section className="section">
            <h3 className="section-title">🔥 Trending</h3>
            <div className="character-feed">
              {featured.map(char => (
                <CharacterCard key={char.id} character={char} />
              ))}
            </div>
          </section>
        )}

        {loading && <div className="loading">Loading...</div>}
      </div>
    </div>
  )
}
