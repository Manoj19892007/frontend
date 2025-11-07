import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    onLogin?.({ name: name.trim(), email: email.trim() })
    const dest = location.state?.from?.pathname || '/'
    navigate(dest, { replace: true })
  }

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <h2 className="auth-title">Welcome to LMS</h2>
        <p className="muted" style={{ marginTop: '-6px' }}>Please sign in to continue</p>
        <div className="form-row">
          <label htmlFor="name">Name (optional)</label>
          <input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn primary auth-btn">Sign In</button>
        </div>
      </form>
    </div>
  )
}
