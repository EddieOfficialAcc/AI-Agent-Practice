import { useState, useEffect } from 'react'
import './Watchlist.css'

function Watchlist() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/watchlist')
      .then((r) => (r.ok ? r.json() : Promise.reject(`HTTP ${r.status}`)))
      .then((d) => { setItems(d); setLoading(false) })
      .catch((e) => { setError(String(e)); setLoading(false) })
  }, [])

  return (
    <>
      <header className="orders-header">
        <div className="header-title">
          <h1>Watchlist</h1>
          <p className="subtitle">Symbols you are tracking for entry points</p>
        </div>
      </header>
      {loading ? (
        <div className="orders-state">Loading watchlist…</div>
      ) : error ? (
        <div className="orders-state orders-state-error">Failed to load: {error}</div>
      ) : items.length === 0 ? (
        <div className="orders-state">Your watchlist is empty.</div>
      ) : (
        <div className="watchlist-grid">
          {items.map((w) => (
            <div key={w.id} className="watchlist-card">
              <div className="wl-card-top">
                <span className="wl-symbol">{w.symbol}</span>
                <span className="wl-date">{w.added_date}</span>
              </div>
              <div className="wl-name">{w.name}</div>
              <div className="wl-target">
                <span className="wl-target-label">Target Price</span>
                <span className="wl-target-value">${w.target_price.toFixed(2)}</span>
              </div>
              {w.notes && <div className="wl-notes">{w.notes}</div>}
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Watchlist
