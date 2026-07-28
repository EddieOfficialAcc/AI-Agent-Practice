import './PortfolioHeader.css'

function fmtMoney(v) {
  return v.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function PortfolioHeader({ summary }) {
  const pnlPositive = summary.total_pnl >= 0
  const pnlClass = pnlPositive ? 'positive' : 'negative'
  const pnlSign = pnlPositive ? '+' : ''

  return (
    <header className="portfolio-header">
      <div className="header-title">
        <h1>Portfolio</h1>
        <p className="subtitle">
          {summary.holding_count} holdings across sectors
        </p>
      </div>
      <div className="portfolio-stats">
        <div className="pstat">
          <span className="pstat-label">Market Value</span>
          <span className="pstat-value">${fmtMoney(summary.total_market_value)}</span>
        </div>
        <div className="pstat">
          <span className="pstat-label">Cost Basis</span>
          <span className="pstat-value">${fmtMoney(summary.total_cost_basis)}</span>
        </div>
        <div className={`pstat ${pnlClass}`}>
          <span className="pstat-label">Total P&amp;L</span>
          <span className="pstat-value">
            {pnlSign}${fmtMoney(summary.total_pnl)}
          </span>
        </div>
        <div className={`pstat ${pnlClass}`}>
          <span className="pstat-label">P&amp;L %</span>
          <span className="pstat-value">
            {pnlSign}{summary.total_pnl_percent.toFixed(2)}%
          </span>
        </div>
      </div>
    </header>
  )
}

export default PortfolioHeader
