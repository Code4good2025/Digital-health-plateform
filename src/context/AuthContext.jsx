import React, { useState, useEffect } from 'react'
import { AuthContext } from './AuthContextObject'

// Initialize state from localStorage to avoid cascading renders
function initializeAuthState() {
  const stored = localStorage.getItem('dhp_token')
  const storedUser = localStorage.getItem('dhp_user')
  
  if (stored && storedUser) {
    return {
      token: stored,
      user: JSON.parse(storedUser),
      loading: false
    }
  }
  // In development, auto-populate a test user so protected pages render
  // without manual login. This only runs when Vite sets the DEV flag.
  try {
    // Use `window` guard and `import.meta.env.DEV` (Vite) to detect dev mode.
    if (typeof window !== 'undefined' && import.meta && import.meta.env && import.meta.env.DEV) {
      const devUser = { id: 'dev-user', name: 'Dev Patient', email: 'dev@local' }
      const devToken = 'dev-local-token'
      localStorage.setItem('dhp_token', devToken)
      localStorage.setItem('dhp_user', JSON.stringify(devUser))
      return { token: devToken, user: devUser, loading: false }
    }
  } catch {
    // ignore when import.meta not available or in environments that disallow it
  }

  return {
    token: null,
    user: null,
    loading: false
  }
}

export function AuthProvider({ children }) {
  const [state, setState] = useState(initializeAuthState)

  // Optional: verify token is still valid on mount
  useEffect(() => {
    const token = localStorage.getItem('dhp_token')
    if (!token) {
      localStorage.removeItem('dhp_user')
      return
    }

    // If we're running in Vite dev and the token is the placeholder dev token,
    // exchange it for a signed JWT from the backend dev helper endpoint.
    try {
      if (typeof window !== 'undefined' && import.meta && import.meta.env && import.meta.env.DEV && token === 'dev-local-token') {
        fetch('/auth/dev-login')
          .then(r => r.json())
          .then(json => {
            if (json && json.ok && json.token && json.user) {
              setState({ token: json.token, user: json.user, loading: false })
              localStorage.setItem('dhp_token', json.token)
              localStorage.setItem('dhp_user', JSON.stringify(json.user))
            }
          })
          .catch(() => {
            // leave dev-local-token in place if exchange fails
          })
      }
    } catch {
      // ignore
    }
  }, [])

  const login = (userData, accessToken) => {
    setState({
      user: userData,
      token: accessToken,
      loading: false
    })
    localStorage.setItem('dhp_token', accessToken)
    localStorage.setItem('dhp_user', JSON.stringify(userData))
  }

  const logout = () => {
    setState({
      user: null,
      token: null,
      loading: false
    })
    localStorage.removeItem('dhp_token')
    localStorage.removeItem('dhp_user')
  }

  const value = {
    user: state.user,
    token: state.token,
    loading: state.loading,
    login,
    logout,
    isAuthenticated: !!state.token
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
