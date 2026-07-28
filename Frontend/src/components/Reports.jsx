import { useState, useEffect } from 'react'
import './Reports.css'

function Reports() {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/reports')
      .then((r) => (r.ok ? r.json() : Promise.reject(`HTTP ${r.status}`)))
      .then((d) => { setReport(d.summary); setLoading(false) })
      .catch((e) => { setError(String(e)); setLoading(false) })
  }, [])

  if (loading) return <div className="orders-state">Generating report…</div>
  if (error) return <div className="orders-state orders-state-error">Failed: {error}</div>
  if (!report) return null

  const statusEntries = Object.entries(report.by_status).sort((a, b) => b[1] - a[1])
  const symbolEntries = Object.entries(report.by_symbol).sort((a, b) => b[1] - a[1])

  return (
    <>
      <header className="orders-header">
        <div className="header-title">
          <h1>Reports</h1>
          <p className="subtitle">Trade activity summary</p>
        </div>
      </header>

      <div className="header-stats">
        <div className="stat">
          <span className="stat-label">Total Orders</span>
          <span className="stat-value">{report.total_orders}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Filled Vol</span>
          <span className="stat-value">{report.filled_volume}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Filled Value</span>
          <span className="stat-value">${report.filled_value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Buy / Sell</span>
          <span className="stat-value">{report.by_side.Buy} / {report.by_side.Sell}</span>
        </div>
      </div>

      <div className="reports-tables">
        <section className="orders-table-wrap">
          <h2 className="report-section-title">By Status</h2>
          <table className="orders-table">
            <thead><tr><th>Status</th><th>Count</th></tr></thead>
            <tbody>
              {statusEntries.map(([s, c]) => (
                <tr key={s}>
                  <td><span className={`status-badge status-${s.toLowerCase()}`}>{s}</span></td>
                  <td className="mono">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="orders-table-wrap">
          <h2 className="report-section-title">By Symbol</h2>
          <table className="orders-table">
            <thead><tr><th>Symbol</th><th>Orders</th></tr></thead>
            <tbody>
              {symbolEntries.map(([s, c]) => (
                <tr key={s}>
                  <td className="symbol">{s}</td>
                  <td className="mono">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  )
}

export default Reports
