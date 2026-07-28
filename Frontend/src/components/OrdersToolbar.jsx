import './OrdersToolbar.css'
import { STATUS_OPTIONS } from '../data/mockOrders'

function OrdersToolbar({ keyword, onKeywordChange, filter, onFilterChange }) {
  return (
    <section className="orders-toolbar">
      <input
        type="text"
        className="search-input"
        placeholder="Search by Order ID or Symbol..."
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <div className="status-filters">
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            type="button"
            className={`filter-chip ${filter === s ? 'active' : ''}`}
            onClick={() => onFilterChange(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  )
}

export default OrdersToolbar
