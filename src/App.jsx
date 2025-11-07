import React, { useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Users from './pages/Users.jsx'
import NotFound from './pages/NotFound.jsx'
import Toast from './components/Toast.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'

export default function App() {
  const [books, setBooks] = useState([
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '978-0201616224', status: 'available', favorite: false, category: 'Programming' },
    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', status: 'available', favorite: true, category: 'Programming' },
  ])
  const [users] = useState([
    { name: 'Alice Johnson', email: 'alice@example.com' },
    { name: 'Bob Smith', email: 'bob@example.com' },
  ])
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('title') // 'title' | 'author'
  const [sortDir, setSortDir] = useState('asc') // 'asc' | 'desc'
  const [theme, setTheme] = useState('dark') // 'dark' | 'light'
  const [page, setPage] = useState(1)
  const pageSize = 5
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [toasts, setToasts] = useState([])
  const [user, setUser] = useState(null)

  React.useEffect(() => {
    // hydrate from localStorage
    try {
      const saved = JSON.parse(localStorage.getItem('lms_books') || 'null')
      if (Array.isArray(saved) && saved.length) setBooks(saved)
    } catch {}
    const savedTheme = localStorage.getItem('lms_theme')
    if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme)
    try {
      const u = JSON.parse(localStorage.getItem('lms_user') || 'null')
      if (u && u.email) setUser(u)
    } catch {}
  }, [])

  React.useEffect(() => {
    // persist books
    try { localStorage.setItem('lms_books', JSON.stringify(books)) } catch {}
  }, [books])

  React.useEffect(() => {
    // apply and persist theme
    document.body.classList.toggle('light', theme === 'light')
    try { localStorage.setItem('lms_theme', theme) } catch {}
  }, [theme])

  React.useEffect(() => {
    try {
      if (user) localStorage.setItem('lms_user', JSON.stringify(user))
      else localStorage.removeItem('lms_user')
    } catch {}
  }, [user])

  const filteredAndSortedBooks = useMemo(() => {
    const s = search.trim().toLowerCase()
    let out = books
      .filter(b => b.title.toLowerCase().includes(s))
      .filter(b => (categoryFilter === 'all' ? true : b.category === categoryFilter))
      .filter(b => (favoritesOnly ? b.favorite : true))
    out.sort((a, b) => a[sortBy].localeCompare(b[sortBy]))
    if (sortDir === 'desc') out.reverse()
    return out
  }, [books, search, sortBy, sortDir, categoryFilter, favoritesOnly])

  const pageCount = Math.max(1, Math.ceil(filteredAndSortedBooks.length / pageSize))
  const pagedBooks = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredAndSortedBooks.slice(start, start + pageSize)
  }, [filteredAndSortedBooks, page])

  React.useEffect(() => {
    // reset to first page on filter/sort changes
    setPage(1)
  }, [search, sortBy, sortDir, categoryFilter, favoritesOnly])

  const stats = useMemo(() => {
    const total = books.length
    const authors = new Set(books.map(b => b.author)).size
    const categories = Array.from(new Set(books.map(b => b.category || 'Uncategorized')))
    const borrowed = books.filter(b => b.status === 'borrowed').length
    const favorites = books.filter(b => b.favorite).length
    return { total, authors, categories, borrowed, favorites }
  }, [books])

  function addBook(book) {
    // prevent duplicate ISBNs
    if (books.some(b => b.isbn === book.isbn)) {
      alert('A book with this ISBN already exists.')
      return
    }
    const withDefaults = { status: 'available', favorite: false, category: 'General', ...book }
    setBooks(prev => [...prev, withDefaults])
    notify(`Added "${withDefaults.title}"`)
  }

  function deleteBook(isbn) {
    setBooks(prev => prev.filter(b => b.isbn !== isbn))
    notify('Book deleted')
  }

  function updateBook(updated) {
    setBooks(prev => prev.map(b => (b.isbn === updated.isbn ? updated : b)))
    notify('Book updated')
  }

  function toggleBorrow(isbn) {
    setBooks(prev => prev.map(b => b.isbn === isbn ? { ...b, status: b.status === 'available' ? 'borrowed' : 'available' } : b))
    const bk = books.find(b => b.isbn === isbn)
    if (bk) notify(bk.status === 'available' ? 'Marked as borrowed' : 'Marked as available')
  }

  function toggleFavorite(isbn) {
    setBooks(prev => prev.map(b => b.isbn === isbn ? { ...b, favorite: !b.favorite } : b))
  }

  function clearBooks() {
    if (!confirm('Clear all books?')) return
    setBooks([])
    notify('Library cleared')
  }

  function exportBooks() {
    const blob = new Blob([JSON.stringify(books, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'library.json'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  function importBooks(jsonText) {
    try {
      const data = JSON.parse(jsonText)
      if (!Array.isArray(data)) throw new Error('Invalid format')
      // basic normalization
      const normalized = data.map(b => ({
        title: b.title || 'Untitled',
        author: b.author || 'Unknown',
        isbn: String(b.isbn || ''),
        status: b.status === 'borrowed' ? 'borrowed' : 'available',
        favorite: !!b.favorite,
        category: b.category || 'General',
      }))
      setBooks(normalized)
      notify('Imported library')
    } catch (e) {
      alert('Failed to import: ' + e.message)
    }
  }

  function notify(message) {
    const id = crypto.randomUUID?.() || String(Date.now() + Math.random())
    setToasts(prev => [...prev, { id, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 2200)
  }

  function login({ name, email }) {
    const u = { name: name || email.split('@')[0], email }
    setUser(u)
    notify(`Welcome, ${u.name}`)
  }

  function logout() {
    setUser(null)
    notify('Logged out')
  }

  return (
    <div className="app-container">
      <Header theme={theme} setTheme={setTheme} user={user} onLogout={logout} />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute user={user}>
                <Home
                  books={pagedBooks}
                  addBook={addBook}
                  deleteBook={deleteBook}
                  updateBook={updateBook}
                  search={search}
                  setSearch={setSearch}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  sortDir={sortDir}
                  setSortDir={setSortDir}
                  page={page}
                  pageCount={pageCount}
                  setPage={setPage}
                  stats={stats}
                  categories={stats.categories}
                  categoryFilter={categoryFilter}
                  setCategoryFilter={setCategoryFilter}
                  favoritesOnly={favoritesOnly}
                  setFavoritesOnly={setFavoritesOnly}
                  onToggleBorrow={toggleBorrow}
                  onToggleFavorite={toggleFavorite}
                  onExport={exportBooks}
                  onImport={importBooks}
                  onClear={clearBooks}
                />
              </ProtectedRoute>
            }
          />
          <Route path="/users" element={<ProtectedRoute user={user}><Users users={users} /></ProtectedRoute>} />
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast toasts={toasts} />
    </div>
  )
}
