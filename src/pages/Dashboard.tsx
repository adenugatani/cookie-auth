import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <section className="mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl items-center px-6 py-12">
      <div className="animate-fade-up grid w-full gap-6 rounded-3xl border border-white/15 bg-gradient-to-br from-[#222222] via-[#181818] to-[#111111] p-8 shadow-panel sm:p-10">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.24em] text-stone-300">Protected Area</p>
          <h1 className="font-heading text-4xl text-stone-100 sm:text-5xl">
            Welcome, {user?.name ?? 'User'}
          </h1>
          <p className="max-w-2xl text-stone-400">
            You are authenticated through global context state. This page is hidden behind a
            protected route and will redirect guests to login.
          </p>
        </div>

        <div className="grid gap-3 rounded-2xl border border-white/15 bg-black/20 p-5 text-sm text-stone-300 sm:grid-cols-2">
          <p>
            <span className="text-stone-400">Email:</span> {user?.email}
          </p>
          <p>
            <span className="text-stone-400">Session:</span> Context + httpOnly cookie-ready
          </p>
        </div>
      </div>
    </section>
  )
}
