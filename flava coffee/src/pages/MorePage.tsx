import {
  Building2,
  ChevronRight,
  FileText,
  Settings,
  Users,
  Warehouse,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { MobileHeader } from '../components/mobile/MobileHeader'
import { Card } from '../components/mobile/ui'

const links = [
  {
    to: '/invoice',
    label: 'Invoice & Billing',
    hint: 'Invoices and delivery challans',
    icon: FileText,
  },
  {
    to: '/customers',
    label: 'Customers',
    hint: 'Accounts, credit & contacts',
    icon: Building2,
  },
  {
    to: '/warehouses',
    label: 'Warehouses',
    hint: 'Stock and utilization',
    icon: Warehouse,
  },
  {
    to: '/users',
    label: 'Users & Teams',
    hint: 'Roles and city coverage',
    icon: Users,
  },
  {
    to: '/settings',
    label: 'Settings',
    hint: 'Preferences and profile',
    icon: Settings,
  },
]

export function MorePage() {
  return (
    <div className="safe-bottom">
      <MobileHeader title="More" subtitle="Tools & shortcuts" />

      <div className="space-y-2.5 px-4 py-4">
        {links.map(({ to, label, hint, icon: Icon }) => (
          <Link key={label} to={to}>
            <Card className="mb-2.5 flex items-center gap-3 p-3.5 active:bg-slate-50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{label}</p>
                <p className="text-[11px] text-muted">{hint}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted" />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
