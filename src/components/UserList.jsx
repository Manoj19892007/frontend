import React from 'react'

export default function UserList({ users }) {
  if (!users?.length) return <p className="muted">No users.</p>
  return (
    <div className="card">
      <h3>Users</h3>
      <ul className="list">
        {users.map((u, idx) => (
          <li key={idx} className="list-item">
            <span className="avatar">{u.name[0]}</span>
            <div className="list-item-body">
              <div className="list-item-title">{u.name}</div>
              <div className="list-item-sub">{u.email}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
