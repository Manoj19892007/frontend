import React from 'react'
import AddBookForm from '../components/AddBookForm.jsx'
import BookList from '../components/BookList.jsx'

export default function Home({
  books,
  addBook,
  deleteBook,
  updateBook,
  search,
  setSearch,
  sortBy,
  setSortBy,
  sortDir,
  setSortDir,
  page,
  pageCount,
  setPage,
  stats,
  categories = [],
  categoryFilter,
  setCategoryFilter,
  favoritesOnly,
  setFavoritesOnly,
  onToggleBorrow,
  onToggleFavorite,
  onExport,
  onImport,
  onClear,
}) {
  const fileInputRef = React.useRef(null)

  function handleImportClick() {
    fileInputRef.current?.click()
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    onImport?.(text)
    e.target.value = ''
  }
  return (
    <section>
      <div className="card toolbar">
        <div className="toolbar-left">
          <input
            className="search"
            placeholder="Search by title..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="toolbar-right">
          <label>Sort by:</label>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
          <button className="btn" onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')} title="Toggle sort direction">
            {sortDir === 'asc' ? '↑ Asc' : '↓ Desc'}
          </button>
          <label>Category:</label>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="all">All</option>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <label className="fav-toggle">
            <input type="checkbox" checked={favoritesOnly} onChange={e => setFavoritesOnly(e.target.checked)} />
            Favorites
          </label>
        </div>
      </div>

      <div className="stats">
        <div className="card stat">
          <div className="stat-label">Total Books</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Unique Authors</div>
          <div className="stat-value">{stats.authors}</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Pages</div>
          <div className="stat-value">{page}/{pageCount}</div>
        </div>
      </div>

      <div className="grid">
        <div>
          <AddBookForm onAdd={addBook} />
          <div className="card actions">
            <button className="btn" onClick={onExport}>Export JSON</button>
            <button className="btn" onClick={handleImportClick}>Import JSON</button>
            <input ref={fileInputRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={handleFileChange} />
            <button className="btn danger" onClick={onClear}>Clear Library</button>
          </div>
        </div>
        <div>
          <h3>Books</h3>
          <BookList
            books={books}
            onDeleteBook={deleteBook}
            onEditBook={updateBook}
            search={search}
            onToggleBorrow={onToggleBorrow}
            onToggleFavorite={onToggleFavorite}
          />
          <div className="pagination card">
            <button className="btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1}>Prev</button>
            <span className="muted">Page {page} of {pageCount}</span>
            <button className="btn" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page >= pageCount}>Next</button>
          </div>
        </div>
      </div>
    </section>
  )
}
