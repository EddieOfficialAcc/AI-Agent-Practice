import './OrdersHeader.css'

function OrdersHeader({ total, filledCount, pendingCount }) {
  return (
    <header className="orders-header">
      <div className="header-title">
        <h1>Trade Orders</h1>
        <p className="subtitle">Real-time view of your order flow</p>
      </div>
      <div className="header-stats">
        <div className="stat">
          <span className="stat-label">Total</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Filled</span>
          <span className="stat-value">{filledCount}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{pendingCount}</span>
        </div>
      </div>
    </header>
  )
}

export default OrdersHeader
