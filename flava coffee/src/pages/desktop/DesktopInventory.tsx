import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { StatusBadge } from '../../components/desktop/StatusBadge'
import {
  DataTable,
  PageHeader,
  Pagination,
  Panel,
  PrimaryButton,
  SearchInput,
  SelectField,
  Tabs,
} from '../../components/desktop/ui'
import { paginate, stockWarehouseCode, useOps, type WarehouseRecord } from '../../store/OpsProvider'
import { fieldClass } from '../../components/Modal'

function warehouseForStock(
  item: { location: string; warehouseCode?: string },
  warehouses: WarehouseRecord[],
) {
  const code = stockWarehouseCode(item, warehouses)
  return warehouses.find((warehouse) => warehouse.code === code)
}

const tabs = ['Inventory', 'Stock Transfer', 'Inbound Log', 'Outbound Log']

export function DesktopInventory() {
  const { data, transferStock } = useOps()
  const desktopInventory = data.desktopInventory
  const [activeTab, setActiveTab] = useState('Inventory')
  const [warehouse, setWarehouse] = useState('All Warehouses')
  const [category, setCategory] = useState('All Categories')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [fromWarehouse, setFromWarehouse] = useState('Karachi (KHI)')
  const [toWarehouse, setToWarehouse] = useState('Lahore (LHE)')
  const [product, setProduct] = useState(desktopInventory[0]?.product ?? '')
  const [bags, setBags] = useState('20')
  const [transferError, setTransferError] = useState('')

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

  const paged = paginate(filtered, page)
  const locations = Array.from(new Set(desktopInventory.map((item) => item.location)))
  const products = Array.from(new Set(desktopInventory.map((item) => item.product)))

  return (
    <div>
      <PageHeader
        title="Warehouse & Inventory"
        subtitle="Monitor stock levels, transfers, and warehouse movements."
        action={
          <PrimaryButton onClick={() => setActiveTab('Stock Transfer')}>
            <Plus className="h-4 w-4" />
            Stock Transfer
          </PrimaryButton>
        }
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
                  onChange={(event) => {
                    setWarehouse(event.target.value)
                    setPage(1)
                  }}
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

            <DataTable
              rows={paged.slice}
              rowKey={(row) => `${row.sku}-${row.location}`}
              columns={[
                {
                  key: 'product',
                  header: 'Product',
                  render: (row) => <span className="font-semibold">{row.product}</span>,
                },
                {
                  key: 'sku',
                  header: 'SKU',
                  render: (row) => (
                    <span className="font-mono text-xs text-muted">{row.sku}</span>
                  ),
                },
                { key: 'category', header: 'Category', render: (row) => row.category },
                { key: 'bags', header: 'Bags in Stock', render: (row) => row.bags },
                { key: 'reserved', header: 'Reserved', render: (row) => row.reserved },
                {
                  key: 'available',
                  header: 'Available',
                  render: (row) => <span className="font-semibold">{row.available}</span>,
                },
                {
                  key: 'status',
                  header: 'Status',
                  render: (row) => <StatusBadge status={row.status} />,
                },
                {
                  key: 'warehouse',
                  header: 'Warehouse',
                  render: (row) => {
                    const warehouse = warehouseForStock(row, data.warehouses)
                    return (
                      <div>
                        <p className="font-medium">{warehouse?.name ?? row.location}</p>
                        {warehouse ? (
                          <p className="text-xs text-muted">{warehouse.code}</p>
                        ) : null}
                      </div>
                    )
                  },
                },
                {
                  key: 'location',
                  header: 'Location',
                  render: (row) => <span className="text-muted">{row.location}</span>,
                },
              ]}
            />
            <Pagination
              page={paged.page}
              pages={paged.pages}
              from={paged.from}
              to={paged.to}
              total={paged.total}
              onPage={setPage}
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
                    setPage(1)
                    setActiveTab('Inventory')
                  }
                }}
              >
                Create Stock Transfer
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <DataTable
            rows={data.stockLogs.filter(
              (log) => log.direction === (activeTab === 'Inbound Log' ? 'Inbound' : 'Outbound'),
            )}
            rowKey={(row) => row.logId}
            columns={[
              {
                key: 'logId',
                header: 'Log #',
                render: (row) => (
                  <span className="font-semibold text-brand-700">{row.logId}</span>
                ),
              },
              { key: 'product', header: 'Product', render: (row) => row.product },
              { key: 'qty', header: 'Bags', render: (row) => row.qty },
              {
                key: 'location',
                header: 'Warehouse',
                render: (row) => {
                  const warehouse = warehouseForStock({ location: row.location }, data.warehouses)
                  return warehouse ? `${warehouse.name} (${warehouse.code})` : row.location
                },
              },
              { key: 'party', header: 'Reference', render: (row) => row.party },
            ]}
          />
        )}
      </Panel>
    </div>
  )
}
