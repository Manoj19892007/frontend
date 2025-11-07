import React, { useState } from 'react'

function BookRow({ book, onDelete, onSave, search, onToggleBorrow, onToggleFavorite }) {
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({ title: book.title, author: book.author, isbn: book.isbn, category: book.category || 'General' })

  function handleSave() {
    if (!form.title.trim() || !form.author.trim()) return
    onSave({ ...book, title: form.title.trim(), author: form.author.trim(), category: form.category.trim() || 'General' })
    setIsEditing(false)
  }

  return (
    <div className="book-row card">
      {isEditing ? (
        <>
          <div className="grid-3">
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <input value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
            <input value={form.isbn} disabled />
          </div>
          <div className="form-row" style={{ marginTop: '0.5rem' }}>
            <label>Category</label>
            <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
          </div>
          <div className="row-actions">
            <button className="btn" onClick={() => setIsEditing(false)}>Cancel</button>
            <button className="btn primary" onClick={handleSave}>Save</button>
          </div>
        </>
      ) : (
        <>
          <div className="grid-3">
            <span><strong>Title:</strong> {highlight(book.title, search)}</span>
            <span><strong>Author:</strong> {book.author}</span>
            <span><strong>ISBN:</strong> {book.isbn}</span>
          </div>
          <div className="meta-line">
            <span className={`badge ${book.status === 'borrowed' ? 'borrowed' : 'available'}`}>{book.status}</span>
            <span className="muted">Category: {book.category || 'General'}</span>
            {book.favorite && <span className="muted">• Favorited</span>}
          </div>
          <div className="row-actions">
            <button className="btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn" onClick={() => onToggleBorrow?.(book.isbn)}>{book.status === 'available' ? 'Borrow' : 'Return'}</button>
            <button className="btn" onClick={() => onToggleFavorite?.(book.isbn)}>{book.favorite ? '★ Favorite' : '☆ Favorite'}</button>
            <button className="btn danger" onClick={() => onDelete(book.isbn)}>Delete</button>
          </div>
        </>
      )}
    </div>
  )
}

function highlight(text, q) {
  const s = q?.trim().toLowerCase()
  if (!s) return text
  const parts = text.split(new RegExp(`(${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'))
  return parts.map((part, i) =>
    part.toLowerCase() === s.toLowerCase() ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>
  )
}

export default function BookList({ books, onDeleteBook, onEditBook, search, onToggleBorrow, onToggleFavorite }) {
  if (!books.length) return <p className="muted">No books found.</p>
  return (
    <div className="book-list">
      {books.map(b => (
        <div key={b.isbn}>
          <BookRow
            book={{ ...b, title: b.title }}
            onDelete={onDeleteBook}
            onSave={onEditBook}
            search={search}
            onToggleBorrow={onToggleBorrow}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  )
}
