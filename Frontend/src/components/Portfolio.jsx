import { useState, useEffect } from 'react'
import PortfolioHeader from './PortfolioHeader'
import PortfolioTable from './PortfolioTable'

const EMPTY_SUMMARY = {
  total_market_value: 0,
  total_cost_basis: 0,
  total_pnl: 0,
  total_pnl_percent: 0,
  holding_count: 0,
}

function Portfolio() {
  const [holdings, setHoldings] = useState([])
  const [summary, setSummary] = useState(EMPTY_SUMMARY)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setHoldings(data.holdings)
        setSummary(data.summary)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <>
      <PortfolioHeader summary={summary} />
      {loading ? (
        <div className="orders-state">Loading portfolio…</div>
      ) : error ? (
        <div className="orders-state orders-state-error">
          Failed to load portfolio: {error}
        </div>
      ) : (
        <PortfolioTable holdings={holdings} />
      )}
    </>
  )
}

export default Portfolio
