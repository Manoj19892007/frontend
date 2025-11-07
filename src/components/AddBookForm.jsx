import React, { useState } from 'react'

export default function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [isbn, setIsbn] = useState('')
  const [category, setCategory] = useState('General')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !author.trim() || !isbn.trim()) return
    onAdd({ title: title.trim(), author: author.trim(), isbn: isbn.trim(), category: category.trim() || 'General' })
    setTitle('')
    setAuthor('')
    setIsbn('')
    setCategory('General')
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Add a New Book</h3>
      <div className="form-row">
        <label htmlFor="title">Title</label>
        <input id="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Book title" />
      </div>
      <div className="form-row">
        <label htmlFor="author">Author</label>
        <input id="author" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author name" />
      </div>
      <div className="form-row">
        <label htmlFor="isbn">ISBN</label>
        <input id="isbn" value={isbn} onChange={e => setIsbn(e.target.value)} placeholder="ISBN" />
      </div>
      <div className="form-row">
        <label htmlFor="category">Category</label>
        <input id="category" value={category} onChange={e => setCategory(e.target.value)} placeholder="e.g., Programming" />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn primary">Add Book</button>
      </div>
    </form>
  )
}
