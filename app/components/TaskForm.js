'use client'

import { useState } from 'react'

export default function TaskForm() {
  const [title, setTitle] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })

    setTitle('')
    location.reload()
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button>Add</button>
    </form>
  )
}
