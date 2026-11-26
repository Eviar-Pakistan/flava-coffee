import {
  BarChart3,
  Boxes,
  Building2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Settings,
  Users,
  Warehouse,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/sales', label: 'Sales & Orders', icon: ClipboardList },
  { to: '/inventory', label: 'Inventory', icon: Boxes },
  { to: '/warehouses', label: 'Warehouses', icon: Warehouse },
  { to: '/customers', label: 'Customers', icon: Building2 },
  { to: '/billing', label: 'Billing & Finance', icon: FileText },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/users', label: 'Users & Teams', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-border bg-[#f8f9fb]">
      <div className="flex items-center gap-2.5 px-5 py-5">
      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg">
       <img
        src="/flava%20logo.png"
        alt="Flava Coffee"
        className="h-full w-full object-contain"
        />
      </div>
        <div>
          <p className="text-sm font-semibold text-ink">Flava testing 23</p>
          <p className="text-[11px] text-muted">Coffee Operations</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3 pb-6">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-muted hover:bg-white hover:text-ink'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
