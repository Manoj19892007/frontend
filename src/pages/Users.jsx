import React from 'react'
import UserList from '../components/UserList.jsx'

export default function Users({ users }) {
  return (
    <section>
      <UserList users={users} />
    </section>
  )
}
