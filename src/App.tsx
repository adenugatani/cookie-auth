import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-stone-100">
      <div className="pointer-events-none absolute inset-0 opacity-90 [background:radial-gradient(1200px_circle_at_8%_-10%,rgba(255,255,255,0.07),transparent_45%),radial-gradient(900px_circle_at_100%_0%,rgba(255,255,255,0.04),transparent_42%),linear-gradient(180deg,#1a1a1a_0%,#111111_65%)]" />
      <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
