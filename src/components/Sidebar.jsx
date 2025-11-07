import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">📚</span>
        <span className="brand-text">Library</span>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}>
          <span>Dashboard</span>
          <span className="tag-new">NEW</span>
        </NavLink>
        <NavLink to="/" end className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}>
          <span>Books</span>
          <span className="tag-new">NEW</span>
        </NavLink>
        <a href="#" className="side-link">
          <span>IssueBooks</span>
          <span className="tag-new">NEW</span>
        </a>
        <a href="#" className="side-link">
          <span>Admins</span>
        </a>
        <NavLink to="/users" className={({ isActive }) => isActive ? 'side-link active' : 'side-link'}>
          <span>Users</span>
        </NavLink>
      </nav>
    </aside>
  )
}
