const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`
  const config = {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  }
  const response = await fetch(url, config)
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }))
    throw new Error(error.detail || 'Request failed')
  }
  return response.json()
}

export const api = {
  getCharacters: (params = {}) => {
    const query = new URLSearchParams(params).toString()
    return request(`/characters${query ? '?' + query : ''}`)
  },

  getCharacter: (id) => request(`/characters/${id}`),

  getCategories: () => request('/characters/categories'),

  createCharacter: (data) => request('/characters', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  updateCharacter: (id, data) => request(`/characters/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  deleteCharacter: (id) => request(`/characters/${id}`, { method: 'DELETE' }),

  sendMessage: (characterId, message, sessionId = null, userRoleplay = null) => request('/chat', {
    method: 'POST',
    body: JSON.stringify({
      character_id: characterId,
      message,
      session_id: sessionId,
      user_roleplay: userRoleplay,
    }),
  }),

  getSessions: () => request('/chat/sessions'),

  getSession: (id) => request(`/chat/sessions/${id}`),

  deleteSession: (id) => request(`/chat/sessions/${id}`, { method: 'DELETE' }),

  health: () => request('/health'),
}
