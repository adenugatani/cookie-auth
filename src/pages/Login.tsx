import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormInput from '../components/form/FormInput'
import PasswordInput from '../components/form/PasswordInput'
import { useAuth } from '../context/AuthContext'

type LoginFormValues = {
  email: string
  password: string
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  })
  const [error, setError] = useState('')

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/dashboard'

  const onSubmit = async (formData: LoginFormValues) => {
    setError('')

    try {
      await login(formData)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in right now.')
    }
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-6xl px-6 py-12">
      <div className="animate-fade-up grid overflow-hidden rounded-3xl border border-white/15 bg-black/30 shadow-[0_30px_80px_rgba(0,0,0,0.65)] lg:grid-cols-2">
        <aside className="relative flex min-h-[320px] flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#202020] to-[#111111] p-8 lg:min-h-[620px] lg:border-b-0 lg:border-r">
          <div className="pointer-events-none absolute inset-0 opacity-60 [background:linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_35%,transparent_100%)]" />
          <div className="relative space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-300">Secure Sign-In</p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">Secure access, minimal surface.</h1>
            <p className="max-w-md text-sm font-medium text-stone-300">
              Sign in to continue. This demo keeps auth state in context while your backend later
              handles httpOnly cookies.
            </p>
          </div>
          <span className="relative h-4" />
        </aside>

        <div className="bg-[#141414]/95 p-8 sm:p-10">
          <header className="mb-7 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">Welcome back</p>
            <h2 className="font-heading text-3xl font-bold text-white">Login</h2>
          </header>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
          <FormInput<LoginFormValues>
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            register={register}
            rules={{
              required: 'Email is required.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address.',
              },
            }}
            error={errors.email?.message}
          />

          <PasswordInput<LoginFormValues>
            label="Password"
            name="password"
            placeholder="At least 8 characters"
            register={register}
            rules={{
              required: 'Password is required.',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters.',
              },
            }}
            error={errors.password?.message}
          />

          {error ? <p className="text-sm text-rose-400">{error}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 rounded-xl border border-white bg-white px-4 py-3 text-base font-extrabold tracking-wide text-black shadow-[0_10px_30px_rgba(255,255,255,0.2)] transition hover:bg-stone-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>

            <p className="text-sm font-medium text-stone-300">
              New here?{' '}
              <Link to="/register" className="font-semibold text-white underline-offset-4 hover:underline">
                Create your account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
