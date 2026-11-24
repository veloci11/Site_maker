import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api } from './api'

export type User = { id: string; name: string; email: string; role: 'customer' | 'admin' }
type AuthValue = { user: User | null; loading: boolean; login: (email: string, password: string) => Promise<User>; logout: () => Promise<void> }
const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { let active = true; api<{ user: User | null }>('/api/auth/me').then(data => { if (active) setUser(data.user) }).catch(() => { if (active) setUser(null) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [])
  const login = useCallback(async (email: string, password: string) => { const { user } = await api<{ user: User }>('/api/auth/login', { method: 'POST', body: { email, password } }); setUser(user); return user }, [])
  const logout = useCallback(async () => { await api('/api/auth/logout', { method: 'POST' }); setUser(null) }, [])
  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export function useAuth() { const context = useContext(AuthContext); if (!context) throw new Error('AuthProvider manquant'); return context }
