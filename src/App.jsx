import { useState } from 'react'
import './App.css'

export default function App() {
  const [fact, setFact] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchCatFact() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('https://catfact.ninja/fact')
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setFact(data.fact)
    } catch (err) {
      setError('Could not fetch a cat fact. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="cat-emoji">🐱</div>
        <h1>Cat Facts</h1>
        <p className="subtitle">Discover fascinating facts about cats</p>

        <div className="fact-box">
          {loading && <p className="loading">Fetching a cat fact...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && fact && <p className="fact">{fact}</p>}
          {!loading && !error && !fact && (
            <p className="placeholder">Click the button to get a cat fact!</p>
          )}
        </div>

        <button onClick={fetchCatFact} disabled={loading} className="btn">
          {loading ? 'Loading...' : fact ? 'Get Another Fact' : 'Get a Cat Fact'}
        </button>
      </div>
    </div>
  )
}
