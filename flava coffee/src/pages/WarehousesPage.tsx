import { useMemo, useState } from 'react'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  Chip,
  SearchBar,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { stockWarehouseCode, useOps } from '../store/OpsProvider'

function bagsInWarehouse(
  code: string,
  inventory: { location: string; warehouseCode?: string; bags: number }[],
  warehouses: { code: string; city: string }[],
) {
  return inventory.reduce((sum, item) => {
    if (stockWarehouseCode(item, warehouses) !== code) return sum
    return sum + item.bags
  }, 0)
}

export function WarehousesPage() {
  const { data } = useOps()
  const warehouseList = data.warehouses
  const [city, setCity] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return warehouseList.filter((w) => {
      const matchCity = city === 'All' || w.city === city
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        w.name.toLowerCase().includes(q) ||
        w.code.toLowerCase().includes(q)
      return matchCity && matchQuery
    })
  }, [warehouseList, city, query])

  return (
    <div className="safe-bottom">
      <MobileHeader title="Warehouses" subtitle="Hubs & capacity" showBack />

      <div className="space-y-3 px-4 py-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search warehouses..."
        />
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {['All', 'Karachi', 'Lahore', 'Islamabad'].map((c) => (
            <Chip
              key={c}
              label={c}
              active={city === c}
              onClick={() => setCity(c)}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map((w) => {
            const bags = bagsInWarehouse(w.code, data.desktopInventory, warehouseList)
            const pct = w.capacityBags <= 0 ? 0 : Math.min(100, Math.round((bags / w.capacityBags) * 100))
            return (
              <Card key={w.code} className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold">{w.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {w.code} · {w.operator}
                    </p>
                  </div>
                  <StatusPill label={w.status} tone={statusTone(w.status)} />
                </div>
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[11px] text-muted">
                    <span>
                      {w.capacityBags > 0 ? `${bags} / ${w.capacityBags} bags` : `${bags} bags`}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand-600"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted">
                  {w.skus} SKUs · {w.value} · {w.manager}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
