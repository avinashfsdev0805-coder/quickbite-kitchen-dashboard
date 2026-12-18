
import { useState } from 'react'

export type DashboardSection =
  | 'CHECKOUTS'
  | 'KITCHEN_ORDERS'
  | 'TV_DISPLAY'
  | 'REPORTS'

function Sidebar({
  activeSection,
  onNavigate,
}: {
  activeSection: DashboardSection
  onNavigate: (section: DashboardSection) => void
}) {
  const [collapsed, setCollapsed] = useState(false)

  const navigationItems: {
    id: DashboardSection
    label: string
    icon: string
  }[] = [
    { id: 'CHECKOUTS', label: 'Checkouts', icon: '💰' },
    { id: 'KITCHEN_ORDERS', label: 'Kitchen Orders', icon: '🍳' },
    { id: 'TV_DISPLAY', label: 'TV Display', icon: '📺' },
    { id: 'REPORTS', label: 'Reports', icon: '📊' },
  ]

  return (
    <aside
      className={`kitchen-sidebar ${
        collapsed ? 'sidebar-collapsed' : ''
      }`}
    >
      <div className="sidebar-brand">
        <h2>{collapsed ? 'QB' : 'QuickBite'}</h2>

        {!collapsed && <span>Restaurant Dashboard</span>}
      </div>

      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? '☰' : '← Collapse'}
      </button>

      <nav className="sidebar-navigation">
        {navigationItems.map(item => (
          <button
            key={item.id}
            className={`nav-link ${
              activeSection === item.id ? 'active' : ''
            }`}
            onClick={() => onNavigate(item.id)}
            title={collapsed ? item.label : ''}
          >
            <span>{item.icon}</span>
            {!collapsed && item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && (
          <>
            <p>Restaurant Staff</p>
            <span>QuickBite Operations</span>
          </>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
