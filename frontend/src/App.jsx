import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home'
import Chat from './pages/Chat'
import Browse from './pages/Browse'
import Create from './pages/Create'
import Sidebar from './components/Sidebar'
import BottomNav from './components/BottomNav'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onMenuClick={() => setSidebarOpen(true)} />} />
          <Route path="/browse" element={<Browse onMenuClick={() => setSidebarOpen(true)} />} />
          <Route path="/chat/:characterId" element={<Chat onMenuClick={() => setSidebarOpen(true)} />} />
          <Route path="/chat/:characterId/:sessionId" element={<Chat onMenuClick={() => setSidebarOpen(true)} />} />
          <Route path="/create" element={<Create onMenuClick={() => setSidebarOpen(true)} />} />
          <Route path="/session/:sessionId" element={<Chat onMenuClick={() => setSidebarOpen(true)} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}
