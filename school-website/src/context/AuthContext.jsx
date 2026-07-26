import { createContext, useContext, useState } from 'react'
import { demoCredentials } from '../data/schoolData'

const AuthContext = createContext(null)
const STORAGE_KEY = 'riverside-auth'

function readStoredAuth() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readStoredAuth)

  function login(username, password) {
    const ok =
      username.trim() === demoCredentials.username &&
      password === demoCredentials.password

    if (!ok) return false

    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore storage errors */
    }
    setIsAuthenticated(true)
    return true
  }

  function logout() {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore storage errors */
    }
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
