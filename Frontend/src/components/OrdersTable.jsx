import './OrdersTable.css'
import { STATUS_CLASS } from '../data/mockOrders'

function OrdersTable({ orders }) {
  return (
    <section className="orders-table-wrap">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Symbol</th>
            <th>Side</th>
            <th>Type</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={8}>No orders match your filters.</td>
            </tr>
          ) : (
            orders.map((o) => (
              <tr key={o.id}>
                <td className="mono">{o.id}</td>
                <td className="symbol">{o.symbol}</td>
                <td>
                  <span className={`side-badge side-${o.side.toLowerCase()}`}>
                    {o.side}
                  </span>
                </td>
                <td>{o.type}</td>
                <td className="mono">{o.price.toFixed(2)}</td>
                <td className="mono">{o.quantity}</td>
                <td>
                  <span className={`status-badge ${STATUS_CLASS[o.status]}`}>
                    {o.status}
                  </span>
                </td>
                <td className="mono muted">{o.time}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  )
}

export default OrdersTable
