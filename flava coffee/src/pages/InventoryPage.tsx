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

export function InventoryPage() {
  const { data } = useOps()
  const warehouses = data.hubs
  const inventoryItems = data.mobileInventory
  const [warehouseId, setWarehouseId] = useState(warehouses[0]?.id ?? 'karachi')
  const [stockChip, setStockChip] = useState('All')
  const [query, setQuery] = useState('')

  const warehouse = warehouses.find((w) => w.id === warehouseId) ?? warehouses[0]

  const filtered = useMemo(() => {
    return inventoryItems.filter((item) => {
      const matchWh = item.warehouse === warehouseId
      const matchChip =
        stockChip === 'All' || item.status === stockChip
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      return matchWh && matchChip && matchQuery
    })
  }, [inventoryItems, warehouseId, stockChip, query])

  return (
    <div className="safe-bottom">
      <MobileHeader title="Inventory" subtitle="Live warehouse stock" />

      <div className="space-y-3 px-4 py-4">
        <div className="flex gap-1 rounded-xl bg-surface p-1">
          {warehouses.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setWarehouseId(w.id)}
              className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold ${
                warehouseId === w.id
                  ? 'bg-white text-ink shadow-sm'
                  : 'text-muted'
              }`}
            >
              {w.name}
            </button>
          ))}
        </div>

        <Card className="p-4">
          <p className="text-sm font-bold">{warehouse.name} Warehouse</p>
          <p className="mt-0.5 text-[11px] text-muted">
            Operated by {warehouse.operator}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div>
              <p className="text-[10px] text-muted">Total Stock</p>
              <p className="mt-0.5 text-sm font-bold">{warehouse.totalStock}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Total SKUs</p>
              <p className="mt-0.5 text-sm font-bold">{warehouse.skus}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Inventory Value</p>
              <p className="mt-0.5 text-sm font-bold">{warehouse.value}</p>
            </div>
          </div>
        </Card>

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search products or SKU..."
        />

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {['All', 'In Stock', 'Low Stock'].map((c) => (
            <Chip
              key={c}
              label={c}
              active={stockChip === c}
              onClick={() => setStockChip(c)}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map((item) => (
            <Card key={item.sku} className="flex items-center gap-3 p-3">
              <img
                src={item.image}
                alt={item.name}
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <StatusPill label={item.status} tone={statusTone(item.status)} />
                </div>
                <p className="mt-0.5 text-[11px] text-muted">
                  {item.bags} bags · {item.price}
                </p>
              </div>
            </Card>
          ))}
          {filtered.length === 0 ? (
            <Card className="px-4 py-10 text-center text-xs text-muted">
              No products in this warehouse filter.
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}
