import { useState } from 'react'

export default function RoleplaySetup({ onSave, onClose, initial }) {
  const [form, setForm] = useState({
    name: initial?.name || '',
    role: initial?.role || '',
    relationship: initial?.relationship || '',
    personality: initial?.personality || '',
  })

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    if (!form.name.trim()) return
    onSave(form)
    onClose()
  }

  return (
    <div className="rp-overlay" onClick={onClose}>
      <div className="rp-modal" onClick={e => e.stopPropagation()}>
        <h3>🎭 Roleplay Setup</h3>
        <p className="rp-subtitle">Define your character in this story</p>

        <div className="form-group">
          <label>Your Character Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={e => update('name', e.target.value)}
            placeholder="e.g. Alex, Captain, Little Brother..."
          />
        </div>

        <div className="form-group">
          <label>Your Role</label>
          <input
            type="text"
            value={form.role}
            onChange={e => update('role', e.target.value)}
            placeholder="e.g. bodyguard, student, rival, childhood friend..."
          />
        </div>

        <div className="form-group">
          <label>Relationship to Character</label>
          <input
            type="text"
            value={form.relationship}
            onChange={e => update('relationship', e.target.value)}
            placeholder="e.g. ex-lover, new roommate, boss, stranger..."
          />
        </div>

        <div className="form-group">
          <label>Your Personality</label>
          <textarea
            value={form.personality}
            onChange={e => update('personality', e.target.value)}
            placeholder="Describe your character's personality, how they act, any quirks..."
            rows={2}
          />
        </div>

        <div className="rp-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={!form.name.trim()}>
            Start Roleplay
          </button>
        </div>
      </div>
    </div>
  )
}
