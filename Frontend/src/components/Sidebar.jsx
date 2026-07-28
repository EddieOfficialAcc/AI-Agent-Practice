import './Sidebar.css'

const NAV_ITEMS = [
  { id: 'orders', label: 'Orders', icon: '\u25A4' },
  { id: 'portfolio', label: 'Portfolio', icon: '\u25A4' },
  { id: 'markets', label: 'Markets', icon: '\u25A4' },
  { id: 'watchlist', label: 'Watchlist', icon: '\u2606' },
  { id: 'reports', label: 'Reports', icon: '\u2261' },
  { id: 'settings', label: 'Settings', icon: '\u2699' },
]

function Sidebar({ open, onClose, activePage, onNavigate }) {
  return (
    <aside className={`sidebar ${open ? 'open' : 'closed'}`}>
      <div className="sidebar-top">
        <div className="sidebar-brand">
          <div className="brand-mark">T</div>
          <div className="brand-text">
            <span className="brand-name">TradeDesk</span>
            <span className="brand-sub">Order Console</span>
          </div>
        </div>
        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onClose}
          aria-label="Hide sidebar"
        >
          <span aria-hidden="true">{`\u2715`}</span>
        </button>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-section-label">Menu</span>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">ED</div>
          <div className="user-info">
            <span className="user-name">Eddie</span>
            <span className="user-role">Trader</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
