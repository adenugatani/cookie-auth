import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import FormInput from '../components/form/FormInput'
import PasswordInput from '../components/form/PasswordInput'
import { useAuth } from '../context/AuthContext'

type RegisterFormValues = {
  name: string
  email: string
  password: string
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const {
    register: formRegister,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
    mode: 'onTouched',
  })
  const [error, setError] = useState('')

  const onSubmit = async (formData: RegisterFormValues) => {
    setError('')

    try {
      await register(formData)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create your account.')
    }
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-6xl px-6 py-12">
      <div className="animate-fade-up grid overflow-hidden rounded-3xl border border-white/15 bg-black/30 shadow-[0_30px_80px_rgba(0,0,0,0.65)] lg:grid-cols-2">
        <aside className="relative flex min-h-[320px] flex-col justify-between border-b border-white/10 bg-gradient-to-br from-[#222222] to-[#111111] p-8 lg:min-h-[660px] lg:border-b-0 lg:border-r">
          <div className="pointer-events-none absolute inset-0 opacity-60 [background:linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_35%,transparent_100%)]" />
          <div className="relative space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-300">New Identity</p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">Create your secure account.</h1>
            <p className="max-w-md text-sm font-medium text-stone-300">
              Register here. In the backend step, credentials will be exchanged for httpOnly
              cookies managed by your C# API.
            </p>
          </div>
          <span className="relative h-4" />
        </aside>

        <div className="bg-[#141414]/95 p-8 sm:p-10">
          <header className="mb-7 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">Get Started</p>
            <h2 className="font-heading text-3xl font-bold text-white">Register</h2>
          </header>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
          <FormInput<RegisterFormValues>
            label="Name"
            name="name"
            placeholder="Ada Lovelace"
            register={formRegister}
            rules={{
              required: 'Name is required.',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters.',
              },
            }}
            error={errors.name?.message}
          />

          <FormInput<RegisterFormValues>
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            register={formRegister}
            rules={{
              required: 'Email is required.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address.',
              },
            }}
            error={errors.email?.message}
          />

          <PasswordInput<RegisterFormValues>
            label="Password"
            name="password"
            placeholder="At least 8 characters"
            register={formRegister}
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
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>

            <p className="text-sm font-medium text-stone-300">
              Already registered?{' '}
              <Link to="/login" className="font-semibold text-white underline-offset-4 hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
