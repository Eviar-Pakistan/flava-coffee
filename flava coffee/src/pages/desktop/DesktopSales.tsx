import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Field, Modal, fieldClass } from '../../components/Modal'
import { RowMenu } from '../../components/RowMenu'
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
import type { OrderStatus } from '../../data/mockData'
import {
  matchesDateRange,
  money,
  paginate,
  useOps,
  type OrderRecord,
} from '../../store/OpsProvider'

const tabs = ['Orders', 'Create Order', 'Approvals', 'Dispatches']
const statuses: OrderStatus[] = [
  'Pending',
  'Approved',
  'Rejected',
  'In Process',
  'Picked',
  'Dispatched',
  'Delivered',
  'Invoiced',
]

const emptyDraft = {
  customer: '',
  city: 'Karachi',
  amount: '',
  note: '',
  status: 'Pending' as OrderStatus,
}

export function DesktopSales() {
  const {
    data,
    addOrder,
    updateOrder,
    deleteOrder,
    salesQuery,
    setSalesQuery,
  } = useOps()
  const [activeTab, setActiveTab] = useState('Orders')
  const [status, setStatus] = useState('All Status')
  const [city, setCity] = useState('All Cities')
  const [dateRange, setDateRange] = useState('Last 30 days')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [customer, setCustomer] = useState(data.customers[0]?.name ?? '')
  const [orderCity, setOrderCity] = useState('Karachi')
  const [bags, setBags] = useState('')
  const [amount, setAmount] = useState('')
  const [editing, setEditing] = useState<OrderRecord | null>(null)
  const [draft, setDraft] = useState(emptyDraft)
  const [formError, setFormError] = useState('')

  const cities = useMemo(
    () => Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...data.warehouses.map((w) => w.city)])),
    [data.warehouses],
  )

  useEffect(() => {
    if (!salesQuery) return
    setQuery(salesQuery)
    setActiveTab('Orders')
    setPage(1)
    setSalesQuery('')
  }, [salesQuery, setSalesQuery])

  const filtered = useMemo(() => {
    return data.orders.filter((order) => {
      const matchStatus = status === 'All Status' || order.status === status
      const matchCity = city === 'All Cities' || order.city === city
      const matchDate = matchesDateRange(order.date, dateRange)
      const matchQuery =
        !query ||
        order.id.toLowerCase().includes(query.toLowerCase()) ||
        order.customer.toLowerCase().includes(query.toLowerCase())
      return matchStatus && matchCity && matchDate && matchQuery
    })
  }, [data.orders, status, city, dateRange, query])

  const paged = paginate(filtered, page)

  const submitOrder = () => {
    const value = Number(amount)
    if (!customer || !Number.isFinite(value) || value <= 0) {
      setFormError('Enter an amount greater than zero.')
      return
    }
    setFormError('')
    addOrder({
      customer,
      city: orderCity,
      amount: money(value),
      note: bags,
    })
    setBags('')
    setAmount('')
    setActiveTab('Orders')
    setPage(1)
  }

  return (
    <div>
      <PageHeader
        title="Sales & Order Management"
        subtitle="Create, approve, and track B2B coffee orders."
        action={
          <PrimaryButton
            onClick={() => {
              setActiveTab('Create Order')
            }}
          >
            <Plus className="h-4 w-4" />
            New Order
          </PrimaryButton>
        }
      />

      <Panel>
        <div className="px-4 pt-2">
          <Tabs
            tabs={tabs}
            active={activeTab}
            onChange={(tab) => {
              setActiveTab(tab)
              setPage(1)
            }}
          />
        </div>

        {activeTab === 'Orders' ? (
          <>
            <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
              <SelectField
                label="Status"
                value={status}
                onChange={(value) => {
                  setStatus(value)
                  setPage(1)
                }}
                options={['All Status', ...statuses]}
              />
              <SelectField
                label="City"
                value={city}
                onChange={(value) => {
                  setCity(value)
                  setPage(1)
                }}
                options={['All Cities', ...cities]}
              />
              <SelectField
                label="Date Range"
                value={dateRange}
                onChange={(value) => {
                  setDateRange(value)
                  setPage(1)
                }}
                options={['Last 7 days', 'Last 30 days', 'This quarter']}
              />
              <div className="ml-auto w-full max-w-xs">
                <p className="mb-1 text-xs font-medium text-muted">Search</p>
                <SearchInput
                  placeholder="Search orders..."
                  value={query}
                  onChange={(value) => {
                    setQuery(value)
                    setPage(1)
                  }}
                />
              </div>
            </div>

            <DataTable
              rows={paged.slice}
              rowKey={(row) => row.id}
              columns={[
                {
                  key: 'id',
                  header: 'Order #',
                  render: (row) => (
                    <span className="font-semibold text-brand-700">{row.id}</span>
                  ),
                },
                { key: 'customer', header: 'Customer', render: (row) => row.customer },
                { key: 'city', header: 'City', render: (row) => row.city },
                {
                  key: 'amount',
                  header: 'Amount',
                  render: (row) => <span className="font-medium">{row.amount}</span>,
                },
                {
                  key: 'status',
                  header: 'Status',
                  render: (row) => <StatusBadge status={row.status} />,
                },
                {
                  key: 'date',
                  header: 'Order Date',
                  render: (row) => <span className="text-muted">{row.date}</span>,
                },
                {
                  key: 'actions',
                  header: 'Actions',
                  className: 'w-16',
                  render: (row) => (
                    <RowMenu
                      onEdit={() => {
                        setEditing(row)
                        setDraft({
                          customer: row.customer,
                          city: row.city,
                          amount: row.amount.replace(/[^\d]/g, ''),
                          note: row.note ?? '',
                          status: row.status,
                        })
                      }}
                      onDelete={() => {
                        if (window.confirm(`Remove ${row.id}?`)) deleteOrder(row.id)
                      }}
                    />
                  ),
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
        ) : activeTab === 'Create Order' ? (
          <div className="grid gap-4 p-6 lg:grid-cols-2">
            <Field label="Customer">
              <select
                className={fieldClass}
                value={customer}
                onChange={(event) => setCustomer(event.target.value)}
              >
                {data.customers.map((item) => (
                  <option key={item.id}>{item.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Deliver to city">
              <select
                className={fieldClass}
                value={orderCity}
                onChange={(event) => setOrderCity(event.target.value)}
              >
                {cities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Amount (PKR)">
              <input
                className={fieldClass}
                inputMode="numeric"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="485000"
              />
            </Field>
            <label className="text-xs font-medium text-muted lg:col-span-2">
              Products / bags
              <textarea
                rows={4}
                value={bags}
                onChange={(event) => setBags(event.target.value)}
                placeholder="e.g. Ethiopia Yirgacheffe — 20 bags"
                className="mt-1.5 w-full rounded-lg border border-border px-3 py-2 text-sm"
              />
            </label>
            <div className="lg:col-span-2">
              {formError ? <p className="mb-3 text-sm text-rose-600">{formError}</p> : null}
              <PrimaryButton onClick={submitOrder}>Submit Order for Approval</PrimaryButton>
            </div>
          </div>
        ) : (
          <DataTable
            rows={data.orders.filter((order) =>
              activeTab === 'Approvals'
                ? order.status === 'Pending' || order.status === 'Approved'
                : order.status === 'Dispatched' ||
                  order.status === 'Picked' ||
                  order.status === 'Delivered',
            )}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'id',
                header: 'Order #',
                render: (row) => (
                  <span className="font-semibold text-brand-700">{row.id}</span>
                ),
              },
              { key: 'customer', header: 'Customer', render: (row) => row.customer },
              { key: 'city', header: 'City', render: (row) => row.city },
              { key: 'amount', header: 'Amount', render: (row) => row.amount },
              {
                key: 'status',
                header: 'Status',
                render: (row) => <StatusBadge status={row.status} />,
              },
              { key: 'date', header: 'Date', render: (row) => row.date },
            ]}
          />
        )}
      </Panel>

      <Modal
        open={editing !== null}
        title={editing ? `Edit ${editing.id}` : 'Edit order'}
        onClose={() => setEditing(null)}
        submitLabel="Save"
        onSubmit={() => {
          if (!editing) return
          const value = Number(draft.amount)
          if (!draft.customer || !Number.isFinite(value) || value <= 0) {
            setFormError('Enter an amount greater than zero.')
            return
          }
          setFormError('')
          updateOrder(editing.id, {
            customer: draft.customer,
            city: draft.city,
            amount: money(value),
            note: draft.note,
            status: draft.status,
          })
          setEditing(null)
        }}
      >
        <Field label="Customer">
          <input
            className={fieldClass}
            value={draft.customer}
            onChange={(event) => setDraft({ ...draft, customer: event.target.value })}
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
        <Field label="Amount (PKR)">
          <input
            className={fieldClass}
            value={draft.amount}
            onChange={(event) => setDraft({ ...draft, amount: event.target.value })}
          />
        </Field>
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
        <Field label="Status">
          <select
            className={fieldClass}
            value={draft.status}
            onChange={(event) =>
              setDraft({ ...draft, status: event.target.value as OrderStatus })
            }
          >
            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </Modal>
    </div>
  )
}
