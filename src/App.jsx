
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('cloudnotes')
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Welcome to CloudNotes!',
        content: 'Your ideas deserve a beautiful space. Create your first note and start organizing your thoughts.',
        category: 'Personal',
        pinned: true,
        date: new Date().toLocaleDateString()
      }
    ]
  })

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Personal')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    localStorage.setItem('cloudnotes', JSON.stringify(notes))
  }, [notes])

  function addNote(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      pinned: false,
      date: new Date().toLocaleDateString()
    }

    setNotes(prev => [newNote, ...prev])
    setTitle('')
    setContent('')
    setCategory('Personal')
    setShowForm(false)
  }

  function deleteNote(id) {
    setNotes(prev => prev.filter(note => note.id !== id))
  }

  function togglePin(id) {
    setNotes(prev =>
      prev.map(note =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    )
  }

  const filteredNotes = notes
    .filter(note =>
      (filter === 'All' || note.category === filter) &&
      (note.title.toLowerCase().includes(search.toLowerCase()) ||
       note.content.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <span>Cloud<span>Notes</span></span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <button
          className={`nav-item ${filter === 'All' ? 'active' : ''}`}
          onClick={() => setFilter('All')}
        >
          <span>▦</span> All Notes
          <span className="note-count">{notes.length}</span>
        </button>

        <p className="menu-label">CATEGORIES</p>

        {['Personal', 'Work', 'Ideas', 'Study'].map(item => (
          <button
            key={item}
            className={`nav-item ${filter === item ? 'active' : ''}`}
            onClick={() => setFilter(item)}
          >
            <span>{item === 'Personal' ? '♡' : item === 'Work' ? '▣' : item === 'Ideas' ? '✧' : '✎'}</span>
            {item}
            <span className="note-count">
              {notes.filter(note => note.category === item).length}
            </span>
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="storage-card">
            <span className="storage-icon">☁</span>
            <strong>Your thoughts, organized.</strong>
            <p>Keep every little idea in one place.</p>
          </div>
          <p className="version">CLOUDNOTES · VERSION 1.0</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> My Notes</div>
          <div className="top-right">
            <span className="online-dot"></span>
            <span>Local workspace</span>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <p className="eyebrow">YOUR PERSONAL SPACE ✨</p>
              <h1>Good things start with an idea.</h1>
              <p className="subtitle">Capture your thoughts, organize your day, and make room for creativity.</p>
            </div>
            <div className="welcome-art">✧</div>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>Total Notes</span>
              <strong>{notes.length}</strong>
              <small>All your thoughts in one place</small>
            </div>
            <div className="stat-card">
              <span>Pinned Notes</span>
              <strong>{notes.filter(note => note.pinned).length}</strong>
              <small>Your important reminders</small>
            </div>
            <div className="stat-card">
              <span>Categories</span>
              <strong>{new Set(notes.map(note => note.category)).size}</strong>
              <small>Ways to stay organized</small>
            </div>
          </div>

          <div className="notes-heading">
            <div>
              <h2>{filter === 'All' ? 'All Notes' : filter + ' Notes'}</h2>
              <p>You have {filteredNotes.length} notes here.</p>
            </div>
            <button className="add-button" onClick={() => setShowForm(!showForm)}>
              {showForm ? '✕ Cancel' : '+ New Note'}
            </button>
          </div>

          {showForm && (
            <form className="note-form" onSubmit={addNote}>
              <h3>Create a new note</h3>
              <input
                placeholder="Give your note a title..."
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
              <textarea
                placeholder="Write down your thoughts..."
                value={content}
                onChange={e => setContent(e.target.value)}
                required
                rows="4"
              />
              <select value={category} onChange={e => setCategory(e.target.value)}>
                <option>Personal</option>
                <option>Work</option>
                <option>Ideas</option>
                <option>Study</option>
              </select>
              <button className="add-button" type="submit">Save Note</button>
            </form>
          )}

          <div className="search-bar">
            <span>⌕</span>
            <input
              placeholder="Search your notes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <span>✧</span>
              <h3>No notes found</h3>
              <p>Try another search or create a new note.</p>
            </div>
          ) : (
            <div className="notes-grid">
              {filteredNotes.map(note => (
                <article className="note-card" key={note.id}>
                  <div className="note-card-top">
                    <span className={`category-tag ${note.category.toLowerCase()}`}>
                      {note.category}
                    </span>
                    <button
                      className="icon-button"
                      title="Pin or unpin note"
                      onClick={() => togglePin(note.id)}
                    >
                      {note.pinned ? '📌' : '♧'}
                    </button>
                  </div>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                  <div className="note-footer">
                    <span>{note.date}</span>
                    <button onClick={() => deleteNote(note.id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <footer>Made with ♡ · CloudNotes</footer>
        </section>
      </main>
    </div>
  )
}

export default App
