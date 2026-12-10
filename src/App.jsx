import { useState, useEffect } from 'react'
import BookList from './components/BookList.jsx'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch(`${API_URL}/api/books`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`)
        }
        return res.json()
      })
      .then((data) => setBooks(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  let content
  if (loading) {
    content = <p>Loading books...</p>
  } else if (error) {
    content = <p>Could not load books. Please try again later.</p>
  } else {
    content = <BookList books={filteredBooks} />
  }

  return (
    <div className="app">
      <h1>Book Tracker</h1>
      <label htmlFor="search">Search books</label>
      <input
        id="search"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {content}
    </div>
  )
}

export default App
