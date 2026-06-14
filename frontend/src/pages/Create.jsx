import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { api } from '../services/api'

const CATEGORIES = ['Romance', 'Fantasy', 'Sci-Fi', 'Mystery', 'Lifestyle', 'Helper', 'Education', 'Horror', 'Comedy', 'General']

export default function Create({ onMenuClick }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    tagline: '',
    description: '',
    avatar: '🤖',
    avatar_url: '',
    category: 'Romance',
    greeting: '*looks at you with a smirk* Hey... what took you so long?',
    scenario: '',
    personality: {
      traits: '',
      speaking_style: '',
      likes: '',
      dislikes: '',
    },
    example_dialogue: [],
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [dialogueInput, setDialogueInput] = useState({ user: '', character: '' })

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }

  const updatePersonality = (field, value) => {
    setForm(prev => ({
      ...prev,
      personality: { ...prev.personality, [field]: value },
    }))
  }

  const addDialogue = () => {
    if (!dialogueInput.user.trim() || !dialogueInput.character.trim()) return
    setForm(prev => ({
      ...prev,
      example_dialogue: [...prev.example_dialogue, { ...dialogueInput }],
    }))
    setDialogueInput({ user: '', character: '' })
  }

  const removeDialogue = (index) => {
    setForm(prev => ({
      ...prev,
      example_dialogue: prev.example_dialogue.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setErrors({ name: 'Name is required' })
      return
    }

    setSubmitting(true)
    try {
      const payload = {
        name: form.name.trim(),
        tagline: form.tagline.trim(),
        description: form.description.trim(),
        avatar: form.avatar,
        avatar_url: form.avatar_url.trim(),
        category: form.category,
        greeting: form.greeting.trim(),
        scenario: form.scenario.trim(),
        personality: {
          traits: form.personality.traits.split(',').map(t => t.trim()).filter(Boolean),
          speaking_style: form.personality.speaking_style.trim(),
          likes: form.personality.likes.split(',').map(t => t.trim()).filter(Boolean),
          dislikes: form.personality.dislikes.split(',').map(t => t.trim()).filter(Boolean),
        },
        example_dialogue: form.example_dialogue,
        is_public: true,
      }

      const char = await api.createCharacter(payload)
      navigate(`/chat/${char.id}`)
    } catch (err) {
      setErrors({ submit: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  const AVATAR_OPTIONS = ['🌙', '🎸', '🦇', '📚', '👔', '⚡', '😈', '🖤', '🔥', '💫', '🌸', '🧙', '🧝', '🦊', '🐉', '👻', '🧛', '🤠', '🎭', '🗡️', '🛸', '🔮', '👩‍🍳', '💪', '🔬', '🔍', '🧘', '🎵', '🏴‍☠️', '🤖', '💋', '🌹', '🍷', '⚔️', '🎭']

  return (
    <div className="page">
      <Header title="Create Character" onMenuClick={onMenuClick} />
      <div className="page-content">
        <form className="create-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Basic Info</h3>

            <div className="form-group">
              <label>Name *</label>
              <input type="text" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Character name" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Avatar</label>
              <div className="avatar-picker-row">
                <div className="avatar-preview">
                  {form.avatar_url ? (
                    <img src={form.avatar_url} alt="" className="avatar-preview-img" />
                  ) : (
                    <span className="avatar-preview-emoji">{form.avatar}</span>
                  )}
                </div>
                <div className="avatar-picker-fields">
                  <input
                    type="text"
                    value={form.avatar_url}
                    onChange={e => update('avatar_url', e.target.value)}
                    placeholder="Paste portrait image URL..."
                  />
                  <p className="form-hint">Paste any image URL for a portrait. Leave blank to use emoji below.</p>
                </div>
              </div>
              <div className="avatar-picker">
                {AVATAR_OPTIONS.map(a => (
                  <button
                    key={a}
                    type="button"
                    className={`avatar-option ${form.avatar === a ? 'selected' : ''}`}
                    onClick={() => update('avatar', a)}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Tagline</label>
              <input type="text" value={form.tagline} onChange={e => update('tagline', e.target.value)} placeholder="Short one-line description" />
            </div>

            <div className="form-group">
              <label>Description / Backstory</label>
              <textarea value={form.description} onChange={e => update('description', e.target.value)} placeholder="Detailed character description, backstory, motivations..." rows={4} />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={e => update('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="form-section">
            <h3>Personality</h3>

            <div className="form-group">
              <label>Traits (comma-separated)</label>
              <input type="text" value={form.personality.traits} onChange={e => updatePersonality('traits', e.target.value)} placeholder="friendly, sarcastic, wise, brave..." />
            </div>

            <div className="form-group">
              <label>Speaking Style</label>
              <input type="text" value={form.personality.speaking_style} onChange={e => updatePersonality('speaking_style', e.target.value)} placeholder="Formal and eloquent, casual and witty..." />
            </div>

            <div className="form-group">
              <label>Likes (comma-separated)</label>
              <input type="text" value={form.personality.likes} onChange={e => updatePersonality('likes', e.target.value)} placeholder="adventure, coffee, books..." />
            </div>

            <div className="form-group">
              <label>Dislikes (comma-separated)</label>
              <input type="text" value={form.personality.dislikes} onChange={e => updatePersonality('dislikes', e.target.value)} placeholder="rudeness, boredom, rain..." />
            </div>
          </div>

          <div className="form-section">
            <h3>Conversation Setup</h3>

            <div className="form-group">
              <label>Greeting Message</label>
              <textarea value={form.greeting} onChange={e => update('greeting', e.target.value)} placeholder="What the character says when you start a chat..." rows={2} />
            </div>

            <div className="form-group">
              <label>Opening Scenario / Context</label>
              <textarea value={form.scenario} onChange={e => update('scenario', e.target.value)} placeholder="Set the scene for the conversation..." rows={2} />
            </div>
          </div>

          <div className="form-section">
            <h3>Example Dialogue</h3>
            <p className="form-hint">Add example exchanges to help the AI understand the character's voice.</p>

            {form.example_dialogue.length > 0 && (
              <div className="dialogue-list">
                {form.example_dialogue.map((d, i) => (
                  <div key={i} className="dialogue-item">
                    <div><strong>User:</strong> {d.user}</div>
                    <div><strong>Character:</strong> {d.character}</div>
                    <button type="button" className="btn btn-sm" onClick={() => removeDialogue(i)}>Remove</button>
                  </div>
                ))}
              </div>
            )}

            <div className="dialogue-input">
              <input type="text" value={dialogueInput.user} onChange={e => setDialogueInput(prev => ({ ...prev, user: e.target.value }))} placeholder="User says..." />
              <input type="text" value={dialogueInput.character} onChange={e => setDialogueInput(prev => ({ ...prev, character: e.target.value }))} placeholder="Character replies..." />
              <button type="button" className="btn btn-secondary" onClick={addDialogue}>Add</button>
            </div>
          </div>

          {errors.submit && <div className="form-error">{errors.submit}</div>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Character'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
