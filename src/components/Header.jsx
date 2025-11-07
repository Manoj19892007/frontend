import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header({ theme = 'dark', setTheme, user, onLogout }) {
  const toggleTheme = () => setTheme?.(prev => (prev === 'dark' ? 'light' : 'dark'))
  return (
    <header className="site-header">
      <div className="container header-inner">
        <h1 className="logo"><Link to="/">LMS</Link></h1>
        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Books</NavLink>
          <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Users</NavLink>
        </nav>
        <div className="header-actions">
          <button className="btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
          </button>
          {user ? (
            <>
              <span className="muted user-pill">{user.name}</span>
              <button className="btn" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <Link className="btn" to="/login">Login</Link>
          )}
        </div>
      </div>
    </header>
  )
}
