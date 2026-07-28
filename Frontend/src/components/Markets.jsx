import { useState, useEffect } from 'react'
import './Markets.css'

function fmtVol(v) {
  if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M'
  if (v >= 1e3) return (v / 1e3).toFixed(0) + 'K'
  return String(v)
}

function Markets() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/markets')
      .then((r) => (r.ok ? r.json() : Promise.reject(`HTTP ${r.status}`)))
      .then((d) => { setQuotes(d); setLoading(false) })
      .catch((e) => { setError(String(e)); setLoading(false) })
  }, [])

  return (
    <>
      <header className="orders-header">
        <div className="header-title">
          <h1>Markets</h1>
          <p className="subtitle">Live quotes for major indices and stocks</p>
        </div>
      </header>
      {loading ? (
        <div className="orders-state">Loading market data…</div>
      ) : error ? (
        <div className="orders-state orders-state-error">Failed to load: {error}</div>
      ) : (
        <section className="orders-table-wrap">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Symbol</th><th>Name</th><th>Price</th>
                <th>Change</th><th>Change %</th><th>Volume</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => {
                const up = q.change >= 0
                const cls = up ? 'pnl-positive' : 'pnl-negative'
                const sign = up ? '+' : ''
                return (
                  <tr key={q.symbol}>
                    <td className="symbol">{q.symbol}</td>
                    <td className="muted">{q.name}</td>
                    <td className="mono">${q.price.toFixed(2)}</td>
                    <td className={`mono ${cls}`}>{sign}${q.change.toFixed(2)}</td>
                    <td className={`mono ${cls}`}>{sign}{q.change_percent.toFixed(2)}%</td>
                    <td className="mono muted">{fmtVol(q.volume)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      )}
    </>
  )
}

export default Markets
