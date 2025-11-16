import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'

export default function Login() {
  const { login } = React.useContext(AppContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const ok = login(email, password)
    if (!ok) {
      setError('Enter any email and password to continue.')
      return
    }
    const from = location.state?.from?.pathname || '/dashboard'
    navigate(from, { replace: true })
  }

  return (
    <div className="layout-auth">
      <div className="auth-card">
        <div className="auth-title">Sign in to NeuroAudit</div>
        <div className="auth-subtitle">
          Use your internal work email to view AI agent actions and policies.
        </div>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <div className="field-label">Work email</div>
            <input
              className="field-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
            />
          </div>
          <div className="field">
            <div className="field-label">Password</div>
            <input
              className="field-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && (
            <div style={{ color: '#f97373', fontSize: 12, marginBottom: 8 }}>{error}</div>
          )}
          <button type="submit" className="btn" style={{ width: '100%', marginTop: 4 }}>
            Sign in
          </button>
        </form>
        <div className="auth-footer">
          This is a prototype. Any credentials will log you in.
        </div>
      </div>
    </div>
  )
}
