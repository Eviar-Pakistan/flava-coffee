import { useMemo, useState } from 'react'
import {
  DataTable,
  PageHeader,
  Panel,
  PrimaryButton,
  SearchInput,
  SelectField,
  Tabs,
} from '../../components/desktop/ui'
import { stockWarehouseCode, matchesDateRange, useOps, type WarehouseRecord } from '../../store/OpsProvider'
import { fieldClass } from '../../components/Modal'

function warehouseForStock(
  item: { location: string; warehouseCode?: string },
  warehouses: WarehouseRecord[],
) {
  const code = stockWarehouseCode(item, warehouses)
  return warehouses.find((warehouse) => warehouse.code === code)
}

function cellTone(status: string) {
  if (status === 'Low Stock') return 'bg-amber-50 text-amber-950'
  if (status === 'Out of Stock') return 'bg-rose-50 text-rose-800'
  return 'bg-emerald-50 text-emerald-950'
}

function InventoryGrid({
  rows,
  warehouses,
}: {
  rows: {
    product: string
    sku: string
    bags: number
    available: number
    status: string
    location: string
    warehouseCode?: string
  }[]
  warehouses: WarehouseRecord[]
}) {
  const products = Array.from(new Set(rows.map((row) => row.product)))
  return (
    <div className="overflow-x-auto">
      <p className="px-4 pt-4 text-sm text-muted">
        The large number is bags free to sell. The line under it is every bag in that warehouse. Green is in stock, amber is low.
      </p>
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-slate-50/80">
            <th className="sticky left-0 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted">
              Product
            </th>
            {warehouses.map((site) => (
              <th
                key={site.code}
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted"
              >
                {site.name}
                <span className="mt-0.5 block font-normal normal-case">{site.code}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td
                colSpan={warehouses.length + 1}
                className="px-4 py-10 text-center text-sm text-muted"
              >
                Nothing matches these filters.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product} className="border-b border-border">
                <th className="sticky left-0 bg-white px-4 py-3 text-left font-semibold text-ink">
                  {product}
                </th>
                {warehouses.map((site) => {
                  const stock = rows.find(
                    (row) => row.product === product && stockWarehouseCode(row, warehouses) === site.code,
                  )
                  if (!stock) {
                    return (
                      <td key={site.code} className="px-4 py-3 text-muted">
                        —
                      </td>
                    )
                  }
                  return (
                    <td key={site.code} className="px-4 py-3">
                      <div className={`inline-block rounded-lg px-3 py-2 ${cellTone(stock.status)}`}>
                        <p className="text-base font-semibold">{stock.available} available</p>
                        <p className="text-[11px]">{stock.bags} in stock</p>
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

const tabs = ['Inventory', 'Stock Transfer', 'Inbound Log', 'Outbound Log']

export function DesktopInventory() {
  const { data, transferStock } = useOps()
  const desktopInventory = data.desktopInventory
  const [activeTab, setActiveTab] = useState('Inventory')
  const [warehouse, setWarehouse] = useState('All Warehouses')
  const [category, setCategory] = useState('All Categories')
  const [query, setQuery] = useState('')
  const [fromWarehouse, setFromWarehouse] = useState('Karachi (KHI)')
  const [toWarehouse, setToWarehouse] = useState('Lahore (LHE)')
  const [product, setProduct] = useState(desktopInventory[0]?.product ?? '')
  const [bags, setBags] = useState('20')
  const [transferError, setTransferError] = useState('')
  const [logRange, setLogRange] = useState('Last 30 days')
  const [logWarehouse, setLogWarehouse] = useState('All Warehouses')
  const [logQuery, setLogQuery] = useState('')

  const filtered = useMemo(() => {
    return desktopInventory.filter((item) => {
      const matchWarehouse =
        warehouse === 'All Warehouses' || stockWarehouseCode(item, data.warehouses) === warehouse
      const matchCategory =
        category === 'All Categories' || item.category === category
      const matchQuery =
        !query ||
        item.product.toLowerCase().includes(query.toLowerCase()) ||
        item.sku.toLowerCase().includes(query.toLowerCase())
      return matchWarehouse && matchCategory && matchQuery
    })
  }, [desktopInventory, data.warehouses, warehouse, category, query])

  const logRows = useMemo(() => {
    const direction = activeTab === 'Inbound Log' ? 'Inbound' : 'Outbound'
    const needle = logQuery.trim().toLowerCase()
    return data.stockLogs.filter((log) => {
      if (log.direction !== direction) return false
      const matchDate = matchesDateRange(log.date, logRange)
      const code = stockWarehouseCode({ location: log.location }, data.warehouses)
      const matchWarehouse = logWarehouse === 'All Warehouses' || code === logWarehouse
      const matchQuery =
        !needle ||
        log.product.toLowerCase().includes(needle) ||
        log.logId.toLowerCase().includes(needle) ||
        log.party.toLowerCase().includes(needle)
      return matchDate && matchWarehouse && matchQuery
    })
  }, [activeTab, data.stockLogs, data.warehouses, logRange, logWarehouse, logQuery])

  const locations = Array.from(new Set(desktopInventory.map((item) => item.location)))
  const products = Array.from(new Set(desktopInventory.map((item) => item.product)))

  return (
    <div>
      <PageHeader
        title="Inventory"
        subtitle="Monitor stock levels, transfers, and warehouse movements."
      />

      <Panel>
        <div className="px-4 pt-2">
          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        </div>

        {activeTab === 'Inventory' ? (
          <>
            <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
              <label className="flex min-w-[180px] flex-col gap-1 text-xs font-medium text-muted">
                Warehouse
                <select
                  className={fieldClass}
                  value={warehouse}
                  onChange={(event) => setWarehouse(event.target.value)}
                >
                  <option value="All Warehouses">All Warehouses</option>
                  {data.warehouses.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <SelectField
                label="Category"
                value={category}
                onChange={setCategory}
                options={['All Categories', 'Single Origin', 'Blend', 'Blend Base']}
              />
              <div className="ml-auto w-full max-w-xs">
                <p className="mb-1 text-xs font-medium text-muted">Search</p>
                <SearchInput
                  placeholder="Search products or SKU..."
                  value={query}
                  onChange={setQuery}
                />
              </div>
            </div>

            <InventoryGrid
              rows={filtered}
              warehouses={
                warehouse === 'All Warehouses'
                  ? data.warehouses
                  : data.warehouses.filter((item) => item.code === warehouse)
              }
            />
          </>
        ) : activeTab === 'Stock Transfer' ? (
          <div className="grid gap-4 p-6 lg:grid-cols-2">
            <SelectField
              label="From warehouse"
              value={fromWarehouse}
              onChange={setFromWarehouse}
              options={locations}
            />
            <SelectField
              label="To warehouse"
              value={toWarehouse}
              onChange={setToWarehouse}
              options={locations}
            />
            <SelectField
              label="Product"
              value={product}
              onChange={setProduct}
              options={products}
            />
            <label className="flex flex-col gap-1 text-xs font-medium text-muted">
              Bags to transfer
              <input
                type="number"
                min={1}
                value={bags}
                onChange={(event) => setBags(event.target.value)}
                className="rounded-lg border border-border px-3 py-2 text-sm"
              />
            </label>
            {transferError ? (
              <p className="text-sm text-rose-600 lg:col-span-2">{transferError}</p>
            ) : null}
            <div className="lg:col-span-2">
              <PrimaryButton
                onClick={() => {
                  const error = transferStock({
                    from: fromWarehouse,
                    to: toWarehouse,
                    product,
                    bags: Number(bags),
                  })
                  setTransferError(error ?? '')
                  if (!error) {
                    setWarehouse('All Warehouses')
                    setCategory('All Categories')
                    setQuery('')
                    setActiveTab('Inventory')
                  }
                }}
              >
                Create Stock Transfer
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
              <SelectField
                label="Date"
                value={logRange}
                onChange={setLogRange}
                options={['Last 7 days', 'Last 30 days', 'This quarter', 'All dates']}
              />
              <label className="flex min-w-[180px] flex-col gap-1 text-xs font-medium text-muted">
                Warehouse
                <select
                  className={fieldClass}
                  value={logWarehouse}
                  onChange={(event) => setLogWarehouse(event.target.value)}
                >
                  <option value="All Warehouses">All Warehouses</option>
                  {data.warehouses.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="ml-auto w-full max-w-xs">
                <p className="mb-1 text-xs font-medium text-muted">Search</p>
                <SearchInput
                  placeholder="Search product, log, or reference..."
                  value={logQuery}
                  onChange={setLogQuery}
                />
              </div>
            </div>
            <DataTable
              rows={logRows}
              rowKey={(row) => row.logId}
              columns={[
                {
                  key: 'logId',
                  header: 'Log #',
                  render: (row) => (
                    <span className="font-semibold text-brand-700">{row.logId}</span>
                  ),
                },
                { key: 'date', header: 'Date', render: (row) => row.date },
                { key: 'product', header: 'Product', render: (row) => row.product },
                { key: 'qty', header: 'Bags', render: (row) => row.qty },
                {
                  key: 'location',
                  header: 'Warehouse',
                  render: (row) => {
                    const site = warehouseForStock({ location: row.location }, data.warehouses)
                    return site ? `${site.name} (${site.code})` : row.location
                  },
                },
                { key: 'party', header: 'Reference', render: (row) => row.party },
              ]}
            />
          </>
        )}
      </Panel>
    </div>
  )
}
