import { useState, useEffect } from 'react'
import './Settings.css'

function Settings() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : Promise.reject(`HTTP ${r.status}`)))
      .then((d) => { setSettings(d); setLoading(false) })
      .catch((e) => { setError(String(e)); setLoading(false) })
  }, [])

  function update(key, val) {
    setSettings((prev) => ({ ...prev, [key]: val }))
    setSavedMsg('')
    // Apply theme immediately so the user sees the change without saving
    if (key === 'theme') {
      document.documentElement.dataset.theme = val
    }
  }

  function save() {
    setSaving(true)
    fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(`HTTP ${r.status}`)))
      .then(() => { setSaving(false); setSavedMsg('Saved!') })
      .catch((e) => { setSaving(false); setError(String(e)) })
  }

  if (loading) return <div className="orders-state">Loading settings…</div>
  if (error) return <div className="orders-state orders-state-error">Failed: {error}</div>

  return (
    <>
      <header className="orders-header">
        <div className="header-title">
          <h1>Settings</h1>
          <p className="subtitle">Customize your trading preferences</p>
        </div>
      </header>

      <div className="settings-form">
        <div className="settings-section">
          <h2 className="settings-section-title">Appearance</h2>
          <div className="settings-row">
            <label>Theme</label>
            <select value={settings.theme || 'light'} onChange={(e) => update('theme', e.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div className="settings-row">
            <label>Show Advanced Charts</label>
            <Toggle on={settings.show_advanced_charts === 'true'} onToggle={() => update('show_advanced_charts', settings.show_advanced_charts === 'true' ? 'false' : 'true')} />
          </div>
        </div>

        <div className="settings-section">
          <h2 className="settings-section-title">Trading Defaults</h2>
          <div className="settings-row">
            <label>Default Order Type</label>
            <select value={settings.default_order_type || 'Market'} onChange={(e) => update('default_order_type', e.target.value)}>
              <option value="Market">Market</option>
              <option value="Limit">Limit</option>
            </select>
          </div>
          <div className="settings-row">
            <label>Default Quantity</label>
            <input type="number" value={settings.default_quantity || '100'} onChange={(e) => update('default_quantity', e.target.value)} />
          </div>
          <div className="settings-row">
            <label>Confirm Before Order</label>
            <Toggle on={settings.confirm_orders === 'true'} onToggle={() => update('confirm_orders', settings.confirm_orders === 'true' ? 'false' : 'true')} />
          </div>
        </div>

        <div className="settings-section">
          <h2 className="settings-section-title">Notifications</h2>
          <div className="settings-row">
            <label>Email Alerts</label>
            <Toggle on={settings.email_alerts === 'true'} onToggle={() => update('email_alerts', settings.email_alerts === 'true' ? 'false' : 'true')} />
          </div>
        </div>

        <div className="settings-actions">
          <button type="button" className="settings-save-btn" onClick={save} disabled={saving}>
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
          {savedMsg && <span className="settings-saved">{savedMsg}</span>}
        </div>
      </div>
    </>
  )
}

function Toggle({ on, onToggle }) {
  return (
    <button
      type="button"
      className={`toggle ${on ? 'toggle-on' : ''}`}
      onClick={onToggle}
      aria-pressed={on}
    >
      <span className="toggle-knob" />
    </button>
  )
}

export default Settings
