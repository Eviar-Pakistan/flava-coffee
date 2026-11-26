import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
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
import type { InvoiceStatus } from '../../data/mockData'
import { money, paginate, useOps, type InvoiceRecord } from '../../store/OpsProvider'

const tabs = ['Invoices', 'Receipts', 'Delivery Notes', 'Payments', 'Customer Ledger']

const invoiceStatuses: InvoiceStatus[] = ['Paid', 'Partially Paid', 'Unpaid', 'Overdue']

export function DesktopBilling() {
  const { data, addInvoice, updateInvoice, deleteInvoice } = useOps()
  const desktopInvoices = data.invoices
  const receiptList = data.receipts
  const paymentList = data.payments
  const [activeTab, setActiveTab] = useState('Invoices')
  const [customer, setCustomer] = useState('All Customers')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<InvoiceRecord | null>(null)
  const [formError, setFormError] = useState('')
  const [draft, setDraft] = useState({
    customer: data.customers[0]?.name ?? '',
    city: 'Karachi',
    amount: '',
    orderId: '',
    status: 'Unpaid' as InvoiceStatus,
  })

  const filtered = useMemo(() => {
    return desktopInvoices.filter((invoice) => {
      const matchCustomer =
        customer === 'All Customers' || invoice.customer === customer
      const matchQuery =
        !query ||
        invoice.id.toLowerCase().includes(query.toLowerCase()) ||
        invoice.orderId.toLowerCase().includes(query.toLowerCase()) ||
        invoice.customer.toLowerCase().includes(query.toLowerCase())
      return matchCustomer && matchQuery
    })
  }, [desktopInvoices, customer, query])

  const paged = paginate(filtered, page)
  const cities = Array.from(
    new Set(['Karachi', 'Lahore', 'Islamabad', ...data.customers.map((item) => item.city)]),
  )

  const saveInvoice = () => {
    const value = Number(draft.amount)
    if (!draft.customer || !Number.isFinite(value) || value <= 0) {
      setFormError('Enter an amount greater than zero.')
      return
    }
    setFormError('')
    if (editing) {
      updateInvoice(editing.id, {
        customer: draft.customer,
        city: draft.city,
        amount: money(value),
        orderId: draft.orderId.trim() || '—',
        status: draft.status,
      })
      setEditing(null)
      return
    }
    addInvoice({
      customer: draft.customer,
      city: draft.city,
      amount: money(value),
      orderId: draft.orderId,
      status: draft.status,
    })
    setCreating(false)
    setDraft({ ...draft, amount: '', orderId: '' })
    setPage(1)
  }

  return (
    <div>
      <PageHeader
        title="Billing & Documentation"
        subtitle="Invoices, receipts, delivery notes, and customer ledgers."
        action={
          <PrimaryButton
            onClick={() => {
              setEditing(null)
              setCreating(true)
            }}
          >
            <Plus className="h-4 w-4" />
            Create Invoice
          </PrimaryButton>
        }
      />

      <Panel>
        <div className="px-4 pt-2">
          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        </div>

        {activeTab === 'Invoices' ? (
          <>
            <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
              <SelectField
                label="Customer"
                value={customer}
                onChange={setCustomer}
                options={[
                  'All Customers',
                  ...Array.from(new Set(data.customers.map((item) => item.name))),
                ]}
              />
              <SelectField
                label="Date Range"
                value="Last 30 days"
                onChange={() => undefined}
                options={['Last 7 days', 'Last 30 days', 'This quarter']}
              />
              <div className="ml-auto w-full max-w-xs">
                <p className="mb-1 text-xs font-medium text-muted">Search</p>
                <SearchInput
                  placeholder="Search invoices..."
                  value={query}
                  onChange={setQuery}
                />
              </div>
            </div>

            <DataTable
              rows={paged.slice}
              rowKey={(row) => row.id}
              columns={[
                {
                  key: 'id',
                  header: 'Invoice #',
                  render: (row) => (
                    <span className="font-semibold text-brand-700">{row.id}</span>
                  ),
                },
                { key: 'orderId', header: 'Order #', render: (row) => row.orderId },
                { key: 'customer', header: 'Customer', render: (row) => row.customer },
                { key: 'city', header: 'City', render: (row) => row.city },
                {
                  key: 'date',
                  header: 'Invoice Date',
                  render: (row) => <span className="text-muted">{row.date}</span>,
                },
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
                  header: 'Actions',
                  className: 'w-16',
                  render: (row) => (
                    <RowMenu
                      onEdit={() => {
                        setCreating(false)
                        setEditing(row)
                        setDraft({
                          customer: row.customer,
                          city: row.city,
                          amount: row.amount.replace(/[^\d]/g, ''),
                          orderId: row.orderId,
                          status: row.status,
                        })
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
              page={paged.page}
              pages={paged.pages}
              from={paged.from}
              to={paged.to}
              total={paged.total}
              onPage={setPage}
            />
          </>
        ) : activeTab === 'Receipts' ? (
          <DataTable
            rows={receiptList}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'id',
                header: 'Receipt #',
                render: (row) => (
                  <span className="font-semibold text-brand-700">{row.id}</span>
                ),
              },
              { key: 'invoiceId', header: 'Invoice', render: (row) => row.invoiceId },
              { key: 'customer', header: 'Customer', render: (row) => row.customer },
              { key: 'amount', header: 'Amount', render: (row) => row.amount },
              { key: 'method', header: 'Method', render: (row) => row.method },
              { key: 'date', header: 'Date', render: (row) => row.date },
            ]}
          />
        ) : activeTab === 'Payments' ? (
          <DataTable
            rows={paymentList}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'id',
                header: 'Payment #',
                render: (row) => (
                  <span className="font-semibold text-brand-700">{row.id}</span>
                ),
              },
              { key: 'customer', header: 'Customer', render: (row) => row.customer },
              { key: 'toward', header: 'Applied To', render: (row) => row.toward },
              { key: 'amount', header: 'Amount', render: (row) => row.amount },
              {
                key: 'status',
                header: 'Status',
                render: (row) => <StatusBadge status={row.status} />,
              },
              { key: 'date', header: 'Date', render: (row) => row.date },
            ]}
          />
        ) : activeTab === 'Delivery Notes' ? (
          <DataTable
            rows={desktopInvoices.map((inv, i) => ({
              id: `DN-${820 + i}`,
              orderId: inv.orderId,
              customer: inv.customer,
              city: inv.city,
              date: inv.date,
              status: i % 2 === 0 ? ('Delivered' as const) : ('Dispatched' as const),
            }))}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'id',
                header: 'Note #',
                render: (row) => (
                  <span className="font-semibold text-brand-700">{row.id}</span>
                ),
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
        ) : (
          <DataTable
            rows={desktopInvoices.map((inv) => ({
              customer: inv.customer,
              city: inv.city,
              invoiced: inv.amount,
              status: inv.status,
              balance:
                inv.status === 'Paid'
                  ? 'PKR 0'
                  : inv.status === 'Partially Paid'
                    ? 'PKR 195,000'
                    : inv.amount,
            }))}
            rowKey={(row) => row.customer + row.invoiced}
            columns={[
              {
                key: 'customer',
                header: 'Customer',
                render: (row) => <span className="font-semibold">{row.customer}</span>,
              },
              { key: 'city', header: 'City', render: (row) => row.city },
              { key: 'invoiced', header: 'Invoiced', render: (row) => row.invoiced },
              { key: 'balance', header: 'Balance', render: (row) => row.balance },
              {
                key: 'status',
                header: 'Status',
                render: (row) => <StatusBadge status={row.status} />,
              },
            ]}
          />
        )}
      </Panel>

      <Modal
        open={creating || editing !== null}
        title={editing ? `Edit ${editing.id}` : 'Create invoice'}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        submitLabel={editing ? 'Save' : 'Create Invoice'}
        onSubmit={saveInvoice}
      >
        {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
        <Field label="Customer">
          <select
            className={fieldClass}
            value={draft.customer}
            onChange={(event) => setDraft({ ...draft, customer: event.target.value })}
          >
            {data.customers.map((item) => (
              <option key={item.id}>{item.name}</option>
            ))}
          </select>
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
        <Field label="Order #">
          <input
            className={fieldClass}
            value={draft.orderId}
            onChange={(event) => setDraft({ ...draft, orderId: event.target.value })}
            placeholder="ORD-2841"
          />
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
            onChange={(event) =>
              setDraft({ ...draft, status: event.target.value as InvoiceStatus })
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
