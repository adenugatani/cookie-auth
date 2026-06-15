import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm transition ${
      isActive
        ? 'bg-white text-black'
        : 'text-stone-300 hover:bg-white/5 hover:text-stone-100'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-stone-800/80 bg-ink-950/85 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-heading text-xl tracking-wide text-stone-100">
          Cookie Auth
        </Link>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-stone-400 sm:inline">{user?.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/80 bg-white px-4 py-2 text-sm font-semibold text-black shadow-[0_8px_24px_rgba(255,255,255,0.2)] transition hover:bg-stone-200 hover:shadow-[0_10px_28px_rgba(255,255,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClassName}>
                Login
              </NavLink>
              <NavLink to="/register" className={linkClassName}>
                Register
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
