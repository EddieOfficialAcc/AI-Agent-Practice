import { useState, useMemo, useEffect } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import OrdersHeader from './components/OrdersHeader'
import OrdersToolbar from './components/OrdersToolbar'
import OrdersTable from './components/OrdersTable'
import Portfolio from './components/Portfolio'
import Markets from './components/Markets'
import Watchlist from './components/Watchlist'
import Reports from './components/Reports'
import Settings from './components/Settings'

function App() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('All')
  const [keyword, setKeyword] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activePage, setActivePage] = useState('orders')

  useEffect(() => {
    fetch('/api/orders')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setOrders(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // Apply saved theme on initial load
  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        if (data.theme) {
          document.documentElement.dataset.theme = data.theme
        }
      })
      .catch(() => {})
  }, [])

  const filteredOrders = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    return orders.filter((o) => {
      const matchesStatus = filter === 'All' || o.status === filter
      const matchesKeyword =
        !kw ||
        o.id.toLowerCase().includes(kw) ||
        o.symbol.toLowerCase().includes(kw)
      return matchesStatus && matchesKeyword
    })
  }, [orders, filter, keyword])

  const filledCount = orders.filter((o) => o.status === 'Filled').length
  const pendingCount = orders.filter((o) => o.status === 'Pending').length

  return (
    <div className="app-layout">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        onNavigate={setActivePage}
      />
      <main className={`orders-page ${sidebarOpen ? '' : 'sidebar-closed'}`}>
        {!sidebarOpen && (
          <button
            type="button"
            className="sidebar-show-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Show sidebar"
          >
            <span aria-hidden="true">{`\u2630`}</span>
          </button>
        )}
        {activePage === 'orders' && (
          <>
            <OrdersHeader
              total={orders.length}
              filledCount={filledCount}
              pendingCount={pendingCount}
            />
            <OrdersToolbar
              keyword={keyword}
              onKeywordChange={setKeyword}
              filter={filter}
              onFilterChange={setFilter}
            />
            {loading ? (
              <div className="orders-state">Loading orders…</div>
            ) : error ? (
              <div className="orders-state orders-state-error">
                Failed to load orders: {error}
              </div>
            ) : (
              <OrdersTable orders={filteredOrders} />
            )}
          </>
        )}
        {activePage === 'portfolio' && <Portfolio />}
        {activePage === 'markets' && <Markets />}
        {activePage === 'watchlist' && <Watchlist />}
        {activePage === 'reports' && <Reports />}
        {activePage === 'settings' && <Settings />}
      </main>
    </div>
  )
}

export default App
