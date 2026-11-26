import { Plus, Warehouse } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Field, Modal, fieldClass } from '../../components/Modal'
import { RowMenu } from '../../components/RowMenu'
import { StatusBadge } from '../../components/desktop/StatusBadge'
import {
  DataTable,
  PageHeader,
  Panel,
  PrimaryButton,
  SearchInput,
  SelectField,
  StatCard,
  Tabs,
} from '../../components/desktop/ui'
import { stockWarehouseCode, useOps, type WarehouseRecord } from '../../store/OpsProvider'

function warehouseStock(code: string, inventory: { location: string; warehouseCode?: string; bags: number; sku: string }[], warehouses: WarehouseRecord[]) {
  const rows = inventory.filter((item) => stockWarehouseCode(item, warehouses) === code)
  return {
    bags: rows.reduce((sum, item) => sum + item.bags, 0),
    skus: new Set(rows.map((item) => item.sku)).size,
  }
}

function fillPercent(bags: number, capacity: number) {
  if (capacity <= 0) return 0
  return Math.min(100, (bags / capacity) * 100)
}

const tabs = ['All Warehouses', 'Inventory', 'Capacity', 'Operators']

export function DesktopWarehouses() {
  const { data, addWarehouse, updateWarehouse, deleteWarehouse, addWarehouseStock } = useOps()
  const warehouseList = data.warehouses
  const [activeTab, setActiveTab] = useState('All Warehouses')
  const [city, setCity] = useState('All Cities')
  const [query, setQuery] = useState('')
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<WarehouseRecord | null>(null)
  const [formError, setFormError] = useState('')
  const [draft, setDraft] = useState({
    name: '',
    city: 'Karachi',
    operator: '',
    manager: '',
    capacityBags: '',
  })
  const [stockWarehouse, setStockWarehouse] = useState(data.warehouses[0]?.code ?? '')
  const [stockProduct, setStockProduct] = useState('')
  const [stockBags, setStockBags] = useState('')
  const [stockError, setStockError] = useState('')

  const productNames = useMemo(
    () => Array.from(new Set(data.desktopInventory.map((item) => item.product))).sort(),
    [data.desktopInventory],
  )
  const selectedProduct = productNames.includes(stockProduct) ? stockProduct : (productNames[0] ?? '')
  const activeCode = warehouseList.some((warehouse) => warehouse.code === stockWarehouse)
    ? stockWarehouse
    : (warehouseList[0]?.code ?? '')
  const activeWarehouse = warehouseList.find((warehouse) => warehouse.code === activeCode)

  const filtered = useMemo(() => {
    return warehouseList.filter((w) => {
      const matchCity = city === 'All Cities' || w.city === city
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        w.name.toLowerCase().includes(q) ||
        w.code.toLowerCase().includes(q) ||
        w.manager.toLowerCase().includes(q)
      return matchCity && matchQuery
    })
  }, [warehouseList, city, query])

  const cities = Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...warehouseList.map((w) => w.city)]))
  const stockFor = (code: string) => warehouseStock(code, data.desktopInventory, warehouseList)
  const stockLines = data.desktopInventory.filter(
    (item) => stockWarehouseCode(item, warehouseList) === activeCode,
  )
  const totalBags = warehouseList.reduce((sum, warehouse) => sum + stockFor(warehouse.code).bags, 0)
  const totalCapacity = warehouseList.reduce((sum, warehouse) => sum + warehouse.capacityBags, 0)

  const openInventory = (code: string) => {
    setStockWarehouse(code)
    setStockError('')
    setActiveTab('Inventory')
  }

  const saveWarehouse = () => {
    const capacityBags = Number(draft.capacityBags)
    if (!draft.name.trim() || !draft.manager.trim()) {
      setFormError('Name and manager are required.')
      return
    }
    if (!Number.isFinite(capacityBags) || capacityBags <= 0) {
      setFormError('Enter a bag capacity greater than zero.')
      return
    }
    setFormError('')
    if (editing) {
      updateWarehouse(editing.code, {
        name: draft.name.trim(),
        city: draft.city,
        operator: draft.operator.trim() || 'Flava In-House',
        manager: draft.manager.trim(),
        capacityBags,
      })
      setCreating(false)
      setEditing(null)
      return
    }
    const code = addWarehouse({
      name: draft.name,
      city: draft.city,
      operator: draft.operator,
      manager: draft.manager,
      capacityBags,
    })
    setCreating(false)
    setEditing(null)
    setStockWarehouse(code)
    setStockError('')
    setActiveTab('Inventory')
  }

  const addStock = () => {
    const error = addWarehouseStock({
      warehouseCode: activeCode,
      product: selectedProduct,
      bags: Number(stockBags),
    })
    setStockError(error ?? '')
    if (!error) setStockBags('')
  }

  return (
    <div>
      <PageHeader
        title="Warehouses"
        subtitle="Capacity, operators, and stock hubs across Pakistan."
        action={
          <PrimaryButton
            onClick={() => {
              setEditing(null)
              setDraft({ name: '', city: 'Karachi', operator: '', manager: '', capacityBags: '' })
              setFormError('')
              setCreating(true)
            }}
          >
            <Plus className="h-4 w-4" />
            Add Warehouse
          </PrimaryButton>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Warehouses" value={String(warehouseList.length)} hint="active hubs" />
        <StatCard label="Bags in Stock" value={String(totalBags)} hint="across all sites" />
        <StatCard
          label="Capacity"
          value={String(totalCapacity)}
          hint={
            totalCapacity > 0
              ? `${Math.round(fillPercent(totalBags, totalCapacity))}% filled`
              : 'set a bag capacity'
          }
        />
        <StatCard label="Inventory Value" value="PKR 95.9M" hint="all warehouses" />
      </div>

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
                  value={activeCode}
                  onChange={(event) => openInventory(event.target.value)}
                >
                  {warehouseList.map((warehouse) => (
                    <option key={warehouse.code} value={warehouse.code}>
                      {warehouse.name} ({warehouse.code})
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex min-w-[200px] flex-1 flex-col gap-1 text-xs font-medium text-muted">
                Product
                <select
                  className={fieldClass}
                  value={selectedProduct}
                  onChange={(event) => setStockProduct(event.target.value)}
                >
                  {productNames.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="flex w-32 flex-col gap-1 text-xs font-medium text-muted">
                Bags to add
                <input
                  type="number"
                  min={1}
                  className={fieldClass}
                  value={stockBags}
                  onChange={(event) => setStockBags(event.target.value)}
                  placeholder="0"
                />
              </label>
              <PrimaryButton onClick={addStock}>Add stock</PrimaryButton>
            </div>
            {stockError ? <p className="px-4 pt-3 text-sm text-rose-600">{stockError}</p> : null}
            {activeWarehouse ? (
              <p className="px-4 pt-4 text-sm text-muted">
                {activeWarehouse.capacityBags > 0
                  ? `${activeWarehouse.name}: ${stockFor(activeCode).bags} / ${activeWarehouse.capacityBags} bags`
                  : `${activeWarehouse.name}: ${stockFor(activeCode).bags} bags`}
              </p>
            ) : null}
            {stockLines.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">No products in this warehouse yet.</p>
            ) : (
              <DataTable
                rows={stockLines}
                rowKey={(row) => `${row.sku}-${row.warehouseCode}-${row.location}`}
                columns={[
                  {
                    key: 'product',
                    header: 'Product',
                    render: (row) => <span className="font-semibold">{row.product}</span>,
                  },
                  {
                    key: 'sku',
                    header: 'SKU',
                    render: (row) => <span className="font-mono text-xs text-muted">{row.sku}</span>,
                  },
                  { key: 'bags', header: 'Bags in Stock', render: (row) => row.bags },
                  { key: 'available', header: 'Available', render: (row) => row.available },
                ]}
              />
            )}
          </>
        ) : activeTab === 'All Warehouses' ? (
          <>
            <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
              <SelectField
                label="City"
                value={city}
                onChange={setCity}
                options={['All Cities', 'Karachi', 'Lahore', 'Islamabad']}
              />
              <div className="ml-auto w-full max-w-xs">
                <p className="mb-1 text-xs font-medium text-muted">Search</p>
                <SearchInput
                  placeholder="Search warehouse or manager..."
                  value={query}
                  onChange={setQuery}
                />
              </div>
            </div>

            <DataTable
              rows={filtered}
              rowKey={(row) => row.code}
              columns={[
                {
                  key: 'code',
                  header: 'Code',
                  render: (row) => (
                    <span className="font-semibold text-brand-700">{row.code}</span>
                  ),
                },
                {
                  key: 'name',
                  header: 'Warehouse',
                  render: (row) => (
                    <button
                      type="button"
                      className="flex items-center gap-2 text-left"
                      onClick={() => openInventory(row.code)}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                        <Warehouse className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-semibold">{row.name}</p>
                        <p className="text-xs text-muted">{row.operator}</p>
                      </div>
                    </button>
                  ),
                },
                { key: 'city', header: 'City', render: (row) => row.city },
                {
                  key: 'util',
                  header: 'Utilization',
                  render: (row) => {
                    const stock = stockFor(row.code)
                    const capacity = row.capacityBags
                    return (
                      <div>
                        <p className="font-medium">
                          {capacity > 0 ? `${stock.bags} / ${capacity} bags` : `${stock.bags} bags`}
                        </p>
                        <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${capacity > 0 && stock.bags > capacity ? 'bg-rose-500' : 'bg-brand-600'}`}
                            style={{ width: `${fillPercent(stock.bags, capacity)}%` }}
                          />
                        </div>
                      </div>
                    )
                  },
                },
                { key: 'skus', header: 'SKUs', render: (row) => stockFor(row.code).skus },
                { key: 'value', header: 'Value', render: (row) => row.value },
                { key: 'manager', header: 'Manager', render: (row) => row.manager },
                {
                  key: 'status',
                  header: 'Status',
                  render: (row) => <StatusBadge status={row.status} />,
                },
                {
                  key: 'actions',
                  header: '',
                  className: 'w-16',
                  render: (row) => (
                    <RowMenu
                      onEdit={() => {
                        setCreating(false)
                        setEditing(row)
                        setFormError('')
                        setDraft({
                          name: row.name,
                          city: row.city,
                          operator: row.operator,
                          manager: row.manager,
                          capacityBags: row.capacityBags > 0 ? String(row.capacityBags) : '',
                        })
                      }}
                      onDelete={() => {
                        if (window.confirm(`Remove ${row.name}?`)) deleteWarehouse(row.code)
                      }}
                    />
                  ),
                },
              ]}
            />
          </>
        ) : (
          <div className="grid gap-4 p-6 md:grid-cols-2">
            {warehouseList.map((w) => {
              const stock = stockFor(w.code)
              return (
                <div
                  key={w.code}
                  className="rounded-xl border border-border bg-surface/50 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{w.name}</p>
                      <p className="text-xs text-muted">
                        {activeTab === 'Operators' ? w.operator : `${w.city} · ${w.code}`}
                      </p>
                    </div>
                    <StatusBadge status={w.status} />
                  </div>
                  <p className="mt-3 text-sm text-muted">
                    {activeTab === 'Capacity'
                      ? `${stock.bags} / ${w.capacityBags} bags`
                      : `Manager: ${w.manager} · ${stock.skus} SKUs · ${w.value}`}
                  </p>
                  {activeTab === 'Capacity' ? (
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-600"
                        style={{ width: `${fillPercent(stock.bags, w.capacityBags)}%` }}
                      />
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        )}
      </Panel>

      <Modal
        open={creating || editing !== null}
        title={editing ? `Edit ${editing.code}` : 'Add warehouse'}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        submitLabel={editing ? 'Save' : 'Add Warehouse'}
        onSubmit={saveWarehouse}
      >
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
        <Field label="Name">
          <input
            className={fieldClass}
            value={draft.name}
            onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          />
        </Field>
        <Field label="City">
          <select
            className={fieldClass}
            value={draft.city}
            onChange={(event) => setDraft({ ...draft, city: event.target.value })}
          >
            {cities.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Operator">
          <input
            className={fieldClass}
            value={draft.operator}
            onChange={(event) => setDraft({ ...draft, operator: event.target.value })}
            placeholder="Flava In-House"
          />
        </Field>
        <Field label="Manager">
          <input
            className={fieldClass}
            value={draft.manager}
            onChange={(event) => setDraft({ ...draft, manager: event.target.value })}
          />
        </Field>
        <Field label="Capacity (bags)">
          <input
            type="number"
            min={1}
            className={fieldClass}
            value={draft.capacityBags}
            onChange={(event) => setDraft({ ...draft, capacityBags: event.target.value })}
          />
        </Field>
      </Modal>
    </div>
  )
}
