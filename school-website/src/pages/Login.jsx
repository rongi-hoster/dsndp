import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { demoCredentials } from '../data/schoolData'

function Login() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    const ok = login(username, password)
    if (!ok) {
      setError('Invalid credentials. Try demo / demo.')
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="page login-page">
      <section className="login-shell">
        <div className="container login-panel">
          <p className="eyebrow">Staff access</p>
          <h1>Sign in</h1>
          <p className="lede">
            Use <code>{demoCredentials.username}</code> / <code>{demoCredentials.password}</code>{' '}
            to open the school dashboard.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              Username
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn-primary">
              Log in
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Login
