import { useMemo, useState } from 'react'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  Chip,
  SearchBar,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { useOps } from '../store/OpsProvider'

export function CustomersPage() {
  const { data } = useOps()
  const customerList = data.customers
  const [status, setStatus] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return customerList.filter((c) => {
      const matchStatus = status === 'All' || c.status === status
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
      return matchStatus && matchQuery
    })
  }, [customerList, status, query])

  return (
    <div className="safe-bottom">
      <MobileHeader title="Customers" subtitle="B2B accounts" showBack />

      <div className="space-y-3 px-4 py-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search customers..."
        />
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {['All', 'Active', 'On Hold', 'Inactive'].map((c) => (
            <Chip
              key={c}
              label={c}
              active={status === c}
              onClick={() => setStatus(c)}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map((c) => (
            <Card key={c.id} className="p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold">{c.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {c.id} · {c.city}
                  </p>
                </div>
                <StatusPill label={c.status} tone={statusTone(c.status)} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-muted">Contact</p>
                  <p className="font-semibold">{c.contact}</p>
                </div>
                <div>
                  <p className="text-muted">Credit limit</p>
                  <p className="font-semibold">{c.creditLimit}</p>
                </div>
                <div>
                  <p className="text-muted">Orders YTD</p>
                  <p className="font-semibold">{c.ordersYtd}</p>
                </div>
                <div>
                  <p className="text-muted">Outstanding</p>
                  <p className="font-semibold">{c.outstanding}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
