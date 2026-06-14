import { useState, useEffect } from 'react'
import Header from '../components/Header'
import CharacterCard from '../components/CharacterCard'
import { api } from '../services/api'

export default function Browse({ onMenuClick }) {
  const [characters, setCharacters] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.getCharacters({ category: selectedCategory !== 'All' ? selectedCategory : undefined, search: search || undefined }),
      api.getCategories(),
    ])
      .then(([charsData, catsData]) => {
        setCharacters(charsData || [])
        setCategories(catsData.categories || [])
      })
      .catch(() => { setCharacters([]); setCategories([]) })
      .finally(() => setLoading(false))
  }, [selectedCategory, search])

  return (
    <div className="page">
      <Header title="Discover" onMenuClick={onMenuClick} />
      <div className="page-content">
        <div className="browse-controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search characters..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="category-filters">
            <button
              className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >All</button>
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >{cat}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : characters.length === 0 ? (
          <div className="empty-state"><p>No characters found.</p></div>
        ) : (
          <div className="character-grid">
            {characters.map(char => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
