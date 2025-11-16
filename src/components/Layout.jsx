import React from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { AppContext } from '../App'
import Chatbot from './Chatbot'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/activity', label: 'Activity Log' },
  { to: '/approvals', label: 'Approvals' },
  { to: '/agents', label: 'Agents' },
  { to: '/policies', label: 'Policies' },
  { to: '/simulation', label: 'Simulation' },
  { to: '/integrations', label: 'Integrations' },
  { to: '/settings', label: 'Settings' },
]

export default function Layout({ children }) {
  const { logout } = React.useContext(AppContext)
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const pageLabel = React.useMemo(() => {
    const item = navItems.find((n) => location.pathname.startsWith(n.to))
    return item?.label || 'Dashboard'
  }, [location.pathname])

  return (
    <>
      <div className="app-shell">
        <aside className="sidebar">
          <div>
            <div className="sidebar-logo">NeuroAudit</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              AI agent action governance
            </div>
          </div>
          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  ['nav-item', isActive ? 'active' : ''].join(' ').trim()
                }
              >
                <span className="bullet" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="nav-footer">
            <div>v0.1 • Prototype</div>
            <div style={{ marginTop: 4 }}>
              <button
                className="btn secondary"
                style={{ padding: '4px 12px', fontSize: 11 }}
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        </aside>
        <main className="main">
          <header className="topbar">
            <div className="topbar-left">
              <div className="env-pill">Environment: PROD</div>
              <div>{pageLabel}</div>
            </div>
            <div className="topbar-right">
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Security Lead</div>
              <div className="avatar">JG</div>
            </div>
          </header>
          <div className="content">{children}</div>
        </main>
      </div>
      <Chatbot />
    </>
  )
}
