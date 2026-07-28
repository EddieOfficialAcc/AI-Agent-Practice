import './PortfolioTable.css'

function fmtMoney(v) {
  return v.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function fmtPct(v) {
  return `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`
}

function PortfolioTable({ holdings }) {
  return (
    <section className="orders-table-wrap">
      <table className="orders-table portfolio-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Sector</th>
            <th>Quantity</th>
            <th>Avg Cost</th>
            <th>Current</th>
            <th>Market Value</th>
            <th>P&amp;L</th>
            <th>P&amp;L %</th>
          </tr>
        </thead>
        <tbody>
          {holdings.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={8}>No holdings found.</td>
            </tr>
          ) : (
            holdings.map((h) => {
              const pnlClass = h.pnl >= 0 ? 'pnl-positive' : 'pnl-negative'
              return (
                <tr key={h.symbol}>
                  <td className="symbol">{h.symbol}</td>
                  <td>
                    <span className="sector-tag">{h.sector}</span>
                  </td>
                  <td className="mono">{h.quantity}</td>
                  <td className="mono">${fmtMoney(h.avg_cost)}</td>
                  <td className="mono">${fmtMoney(h.current_price)}</td>
                  <td className="mono">${fmtMoney(h.market_value)}</td>
                  <td className={`mono ${pnlClass}`}>
                    {h.pnl >= 0 ? '+' : ''}${fmtMoney(h.pnl)}
                  </td>
                  <td className={`mono ${pnlClass}`}>{fmtPct(h.pnl_percent)}</td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </section>
  )
}

export default PortfolioTable
