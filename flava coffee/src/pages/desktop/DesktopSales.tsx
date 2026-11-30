import { Plus, Trash2 } from 'lucide-react'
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
import type { InvoiceStatus, OrderStatus } from '../../data/mockData'
import {
  currentDate,
  displayDate,
  matchesDateRange,
  money,
  orderDue,
  paginate,
  useOps,
  type OrderRecord,
} from '../../store/OpsProvider'

const tabs = ['Orders', 'Invoices', 'Delivery Challans']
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
const invoiceStatuses: InvoiceStatus[] = ['Paid', 'Partially Paid', 'Unpaid', 'Overdue']

function approvalLabel(status: OrderStatus) {
  if (status === 'Rejected') return 'Rejected'
  if (status === 'Pending') return 'Pending'
  return 'Approved'
}

function toDisplay(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return displayDate(new Date(year, month - 1, day))
}

export function DesktopSales() {
  const {
    data,
    addOrder,
    updateOrder,
    deleteOrder,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    salesQuery,
    setSalesQuery,
  } = useOps()
  const [activeTab, setActiveTab] = useState('Orders')
  const [status, setStatus] = useState('All Status')
  const [city, setCity] = useState('All Cities')
  const [dateRange, setDateRange] = useState('Last 30 days')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)
  const [customer, setCustomer] = useState(data.customers[0]?.name ?? '')
  const [orderCity, setOrderCity] = useState('Karachi')
  const [amount, setAmount] = useState('')
  const [requiredBy, setRequiredBy] = useState(() => {
    const date = currentDate()
    date.setDate(date.getDate() + 7)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${date.getFullYear()}-${month}-${day}`
  })
  const [lines, setLines] = useState([{ product: data.desktopInventory[0]?.product ?? '', bags: '10' }])
  const [editing, setEditing] = useState<OrderRecord | null>(null)
  const [draft, setDraft] = useState({
    customer: '',
    city: 'Karachi',
    amount: '',
    status: 'Pending' as OrderStatus,
  })
  const [invoiceOpen, setInvoiceOpen] = useState(false)
  const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null)
  const [invoiceDraft, setInvoiceDraft] = useState({
    customer: data.customers[0]?.name ?? '',
    city: 'Karachi',
    orderId: '',
    amount: '',
    status: 'Unpaid' as InvoiceStatus,
  })
  const [formError, setFormError] = useState('')

  const cities = useMemo(
    () => Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...data.warehouses.map((w) => w.city)])),
    [data.warehouses],
  )
  const products = useMemo(
    () => Array.from(new Set(data.desktopInventory.map((item) => item.product))).sort(),
    [data.desktopInventory],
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
  const invoicePage = paginate(
    data.invoices.filter((invoice) => {
      const q = query.toLowerCase()
      return (
        !q ||
        invoice.id.toLowerCase().includes(q) ||
        invoice.customer.toLowerCase().includes(q) ||
        invoice.orderId.toLowerCase().includes(q)
      )
    }),
    page,
  )
  const challans = data.invoices.map((invoice, index) => ({
    id: `DN-${820 + index}`,
    orderId: invoice.orderId,
    customer: invoice.customer,
    city: invoice.city,
    date: invoice.date,
    status: (index % 2 === 0 ? 'Delivered' : 'Dispatched') as 'Delivered' | 'Dispatched',
  }))

  const submitOrder = () => {
    const value = Number(amount)
    const parsed = lines
      .map((line) => ({ product: line.product, bags: Number(line.bags) }))
      .filter((line) => line.product && Number.isFinite(line.bags) && line.bags > 0)
    if (!customer || !Number.isFinite(value) || value <= 0) {
      setFormError('Enter an amount greater than zero.')
      return
    }
    if (parsed.length === 0) {
      setFormError('Add at least one product line.')
      return
    }
    setFormError('')
    addOrder({
      customer,
      city: orderCity,
      amount: money(value),
      requiredBy: toDisplay(requiredBy),
      lines: parsed,
    })
    setAmount('')
    setLines([{ product: products[0] ?? '', bags: '10' }])
    setCreating(false)
    setActiveTab('Orders')
    setPage(1)
  }

  const saveInvoice = () => {
    const value = Number(invoiceDraft.amount)
    if (!invoiceDraft.customer || !Number.isFinite(value) || value <= 0) {
      setFormError('Enter an invoice amount greater than zero.')
      return
    }
    setFormError('')
    if (editingInvoiceId) {
      updateInvoice(editingInvoiceId, {
        customer: invoiceDraft.customer,
        city: invoiceDraft.city,
        orderId: invoiceDraft.orderId.trim() || '—',
        amount: money(value),
        status: invoiceDraft.status,
      })
    } else {
      addInvoice({
        customer: invoiceDraft.customer,
        city: invoiceDraft.city,
        orderId: invoiceDraft.orderId,
        amount: money(value),
        status: invoiceDraft.status,
      })
      setPage(1)
    }
    setInvoiceOpen(false)
    setEditingInvoiceId(null)
  }

  return (
    <div>
      <PageHeader
        title="Sales & Orders"
        subtitle="Orders, invoices, and delivery challans."
        action={
          <PrimaryButton
            onClick={() => {
              setFormError('')
              if (activeTab === 'Invoices') {
                setEditingInvoiceId(null)
                setInvoiceDraft({
                  customer: data.customers[0]?.name ?? '',
                  city: 'Karachi',
                  orderId: '',
                  amount: '',
                  status: 'Unpaid',
                })
                setInvoiceOpen(true)
                return
              }
              setActiveTab('Orders')
              setCreating(true)
            }}
          >
            <Plus className="h-4 w-4" />
            {activeTab === 'Invoices' ? 'New Invoice' : 'New Order'}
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
                  render: (row) => <span className="font-semibold text-brand-700">{row.id}</span>,
                },
                { key: 'customer', header: 'Customer', render: (row) => row.customer },
                { key: 'city', header: 'City', render: (row) => row.city },
                {
                  key: 'lines',
                  header: 'Items',
                  render: (row) =>
                    row.lines && row.lines.length > 0
                      ? row.lines.map((line) => `${line.product} × ${line.bags}`).join(', ')
                      : '—',
                },
                {
                  key: 'amount',
                  header: 'Amount',
                  render: (row) => <span className="font-medium">{row.amount}</span>,
                },
                {
                  key: 'approval',
                  header: 'Approval',
                  render: (row) => <StatusBadge status={approvalLabel(row.status)} />,
                },
                {
                  key: 'dispatch',
                  header: 'Dispatch',
                  render: (row) => {
                    const dispatch = data.dispatches.find((item) => item.orderId === row.id)
                    if (dispatch) return dispatch.status
                    if (row.status === 'Dispatched' || row.status === 'Picked' || row.status === 'Delivered') {
                      return <StatusBadge status={row.status} />
                    }
                    return '—'
                  },
                },
                {
                  key: 'due',
                  header: 'Required by',
                  render: (row) => {
                    const due = orderDue(row)
                    return <span className="text-muted">{due ? displayDate(due) : '—'}</span>
                  },
                },
                {
                  key: 'actions',
                  header: '',
                  className: 'w-16',
                  render: (row) => (
                    <RowMenu
                      onEdit={() => {
                        setFormError('')
                        setEditing(row)
                        setDraft({
                          customer: row.customer,
                          city: row.city,
                          amount: row.amount.replace(/[^\d]/g, ''),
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
        ) : activeTab === 'Invoices' ? (
          <>
            <DataTable
              rows={invoicePage.slice}
              rowKey={(row) => row.id}
              columns={[
                {
                  key: 'id',
                  header: 'Invoice #',
                  render: (row) => <span className="font-semibold text-brand-700">{row.id}</span>,
                },
                { key: 'orderId', header: 'Order #', render: (row) => row.orderId },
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
                  key: 'actions',
                  header: '',
                  className: 'w-16',
                  render: (row) => (
                    <RowMenu
                      onEdit={() => {
                        setFormError('')
                        setEditingInvoiceId(row.id)
                        setInvoiceDraft({
                          customer: row.customer,
                          city: row.city,
                          orderId: row.orderId,
                          amount: row.amount.replace(/[^\d]/g, ''),
                          status: row.status,
                        })
                        setInvoiceOpen(true)
                      }}
                      onDelete={() => {
                        if (window.confirm(`Remove ${row.id}?`)) deleteInvoice(row.id)
                      }}
                    />
                  ),
                },
              ]}
            />
            <Pagination
              page={invoicePage.page}
              pages={invoicePage.pages}
              from={invoicePage.from}
              to={invoicePage.to}
              total={invoicePage.total}
              onPage={setPage}
            />
          </>
        ) : (
          <DataTable
            rows={challans}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'id',
                header: 'Challan #',
                render: (row) => <span className="font-semibold text-brand-700">{row.id}</span>,
              },
              { key: 'orderId', header: 'Order #', render: (row) => row.orderId },
              { key: 'customer', header: 'Customer', render: (row) => row.customer },
              { key: 'city', header: 'City', render: (row) => row.city },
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
        open={creating}
        title="New order"
        onClose={() => setCreating(false)}
        submitLabel="Submit Order"
        onSubmit={submitOrder}
      >
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
        <Field label="Customer">
          <select className={fieldClass} value={customer} onChange={(event) => setCustomer(event.target.value)}>
            {data.customers.map((item) => (
              <option key={item.id}>{item.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Deliver to city">
          <select className={fieldClass} value={orderCity} onChange={(event) => setOrderCity(event.target.value)}>
            {cities.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Required by">
          <input
            type="date"
            className={fieldClass}
            value={requiredBy}
            onChange={(event) => setRequiredBy(event.target.value)}
          />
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
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted">Line items</p>
          {lines.map((line, index) => (
            <div key={index} className="flex items-center gap-2">
              <select
                className={fieldClass}
                value={line.product}
                onChange={(event) =>
                  setLines(lines.map((item, itemIndex) => (itemIndex === index ? { ...item, product: event.target.value } : item)))
                }
              >
                {products.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
              <input
                className={`${fieldClass} w-24`}
                inputMode="numeric"
                value={line.bags}
                onChange={(event) =>
                  setLines(lines.map((item, itemIndex) => (itemIndex === index ? { ...item, bags: event.target.value } : item)))
                }
                placeholder="Bags"
              />
              <button
                type="button"
                className="rounded-md p-2 text-muted hover:bg-surface"
                aria-label="Remove line"
                onClick={() => setLines(lines.filter((_, itemIndex) => itemIndex !== index))}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="text-sm font-semibold text-brand-700"
            onClick={() => setLines([...lines, { product: products[0] ?? '', bags: '1' }])}
          >
            Add line
          </button>
        </div>
      </Modal>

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
            status: draft.status,
          })
          setEditing(null)
        }}
      >
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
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
        <Field label="Status">
          <select
            className={fieldClass}
            value={draft.status}
            onChange={(event) => setDraft({ ...draft, status: event.target.value as OrderStatus })}
          >
            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </Modal>

      <Modal
        open={invoiceOpen}
        title={editingInvoiceId ? `Edit ${editingInvoiceId}` : 'Create invoice'}
        onClose={() => {
          setInvoiceOpen(false)
          setEditingInvoiceId(null)
        }}
        submitLabel={editingInvoiceId ? 'Save' : 'Create Invoice'}
        onSubmit={saveInvoice}
      >
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
        <Field label="Customer">
          <select
            className={fieldClass}
            value={invoiceDraft.customer}
            onChange={(event) => setInvoiceDraft({ ...invoiceDraft, customer: event.target.value })}
          >
            {data.customers.map((item) => (
              <option key={item.id}>{item.name}</option>
            ))}
          </select>
        </Field>
        <Field label="City">
          <select
            className={fieldClass}
            value={invoiceDraft.city}
            onChange={(event) => setInvoiceDraft({ ...invoiceDraft, city: event.target.value })}
          >
            {cities.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Order #">
          <input
            className={fieldClass}
            value={invoiceDraft.orderId}
            onChange={(event) => setInvoiceDraft({ ...invoiceDraft, orderId: event.target.value })}
          />
        </Field>
        <Field label="Amount (PKR)">
          <input
            className={fieldClass}
            value={invoiceDraft.amount}
            onChange={(event) => setInvoiceDraft({ ...invoiceDraft, amount: event.target.value })}
          />
        </Field>
        <Field label="Status">
          <select
            className={fieldClass}
            value={invoiceDraft.status}
            onChange={(event) =>
              setInvoiceDraft({ ...invoiceDraft, status: event.target.value as InvoiceStatus })
            }
          >
            {invoiceStatuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </Modal>
    </div>
  )
}
