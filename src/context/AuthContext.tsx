import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type AuthUser = {
  id: string
  name: string
  email: string
}

type LoginPayload = {
  email: string
  password: string
}

type RegisterPayload = {
  name: string
  email: string
  password: string
}

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    await sleep(500)

    if (!email || !password) {
      throw new Error('Email and password are required.')
    }

    const mockUser: AuthUser = {
      id: 'u_1001',
      name: 'Cookie Tester',
      email,
    }

    setUser(mockUser)
  }, [])

  const register = useCallback(async ({ name, email, password }: RegisterPayload) => {
    await sleep(600)

    if (!name || !email || !password) {
      throw new Error('All fields are required.')
    }

    const mockUser: AuthUser = {
      id: 'u_1002',
      name,
      email,
    }

    setUser(mockUser)
  }, [])

  const logout = useCallback(async () => {
    await sleep(250)
    setUser(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }

  return context
}
