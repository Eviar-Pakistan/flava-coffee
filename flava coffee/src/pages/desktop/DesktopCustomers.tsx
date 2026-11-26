import { Building2, Plus } from 'lucide-react'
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
  StatCard,
  Tabs,
} from '../../components/desktop/ui'
import type { EntityStatus } from '../../data/mockData'
import { paginate, useOps, type CustomerRecord } from '../../store/OpsProvider'

const tabs = ['Customers', 'Credit Terms', 'Contacts']

export function DesktopCustomers() {
  const { data, addCustomer, updateCustomer, deleteCustomer } = useOps()
  const customerList = data.customers
  const [activeTab, setActiveTab] = useState('Customers')
  const [city, setCity] = useState('All Cities')
  const [status, setStatus] = useState('All Status')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<CustomerRecord | null>(null)
  const [creating, setCreating] = useState(false)
  const [formError, setFormError] = useState('')
  const [draft, setDraft] = useState({
    name: '',
    city: 'Karachi',
    segment: 'Café Chain',
    contact: '',
    phone: '',
    status: 'Active' as EntityStatus,
  })

  const filtered = useMemo(() => {
    return customerList.filter((c) => {
      const matchCity = city === 'All Cities' || c.city === city
      const matchStatus = status === 'All Status' || c.status === status
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.contact.toLowerCase().includes(q)
      return matchCity && matchStatus && matchQuery
    })
  }, [customerList, city, status, query])

  const paged = paginate(filtered, page)
  const cities = Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...customerList.map((c) => c.city)]))

  const openCreate = () => {
    setEditing(null)
    setDraft({
      name: '',
      city: 'Karachi',
      segment: 'Café Chain',
      contact: '',
      phone: '',
      status: 'Active',
    })
    setCreating(true)
  }

  const saveCustomer = () => {
    if (!draft.name.trim() || !draft.contact.trim()) {
      setFormError('Name and contact are required.')
      return
    }
    setFormError('')
    if (editing) {
      updateCustomer(editing.id, {
        name: draft.name.trim(),
        city: draft.city,
        segment: draft.segment.trim() || 'Café Chain',
        contact: draft.contact.trim(),
        phone: draft.phone.trim(),
        status: draft.status,
      })
    } else {
      addCustomer(draft)
      setPage(1)
    }
    setCreating(false)
    setEditing(null)
  }

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle="B2B accounts, credit exposure, and buying contacts."
        action={
          <PrimaryButton onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Add Customer
          </PrimaryButton>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Accounts"
          value={String(customerList.filter((c) => c.status === 'Active').length)}
          hint={`of ${customerList.length} total`}
        />
        <StatCard label="Credit Book" value="PKR 24.5M" hint="approved limits" />
        <StatCard label="Outstanding" value="PKR 2.35M" hint="open receivables" />
        <StatCard label="Orders YTD" value="229" hint="across all cities" />
      </div>

      <Panel>
        <div className="px-4 pt-2">
          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        </div>

        <div className="flex flex-wrap items-end gap-3 border-b border-border px-4 py-4">
          <SelectField
            label="City"
            value={city}
            onChange={setCity}
            options={['All Cities', 'Karachi', 'Lahore', 'Islamabad']}
          />
          <SelectField
            label="Status"
            value={status}
            onChange={setStatus}
            options={['All Status', 'Active', 'On Hold', 'Inactive']}
          />
          <div className="ml-auto w-full max-w-xs">
            <p className="mb-1 text-xs font-medium text-muted">Search</p>
            <SearchInput
              placeholder="Search customer or contact..."
              value={query}
              onChange={setQuery}
            />
          </div>
        </div>

        {activeTab === 'Customers' ? (
          <>
            <DataTable
              rows={paged.slice}
              rowKey={(row) => row.id}
              columns={[
                {
                  key: 'id',
                  header: 'ID',
                  render: (row) => (
                    <span className="font-semibold text-brand-700">{row.id}</span>
                  ),
                },
                {
                  key: 'name',
                  header: 'Customer',
                  render: (row) => (
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                        <Building2 className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-semibold">{row.name}</p>
                        <p className="text-xs text-muted">{row.segment}</p>
                      </div>
                    </div>
                  ),
                },
                { key: 'city', header: 'City', render: (row) => row.city },
                { key: 'contact', header: 'Contact', render: (row) => row.contact },
                {
                  key: 'orders',
                  header: 'Orders YTD',
                  render: (row) => row.ordersYtd,
                },
                {
                  key: 'outstanding',
                  header: 'Outstanding',
                  render: (row) => (
                    <span className="font-medium">{row.outstanding}</span>
                  ),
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
                        setCreating(false)
                        setEditing(row)
                        setDraft({
                          name: row.name,
                          city: row.city,
                          segment: row.segment,
                          contact: row.contact,
                          phone: row.phone,
                          status: row.status,
                        })
                      }}
                      onDelete={() => {
                        if (window.confirm(`Remove ${row.name}?`)) deleteCustomer(row.id)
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
        ) : activeTab === 'Credit Terms' ? (
          <DataTable
            rows={filtered}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'name',
                header: 'Customer',
                render: (row) => <span className="font-semibold">{row.name}</span>,
              },
              {
                key: 'limit',
                header: 'Credit Limit',
                render: (row) => row.creditLimit,
              },
              {
                key: 'out',
                header: 'Outstanding',
                render: (row) => row.outstanding,
              },
              {
                key: 'status',
                header: 'Account Status',
                render: (row) => <StatusBadge status={row.status} />,
              },
            ]}
          />
        ) : (
          <DataTable
            rows={filtered}
            rowKey={(row) => row.id}
            columns={[
              {
                key: 'name',
                header: 'Customer',
                render: (row) => <span className="font-semibold">{row.name}</span>,
              },
              { key: 'contact', header: 'Primary Contact', render: (row) => row.contact },
              { key: 'phone', header: 'Phone', render: (row) => row.phone },
              { key: 'city', header: 'City', render: (row) => row.city },
            ]}
          />
        )}
      </Panel>

      <Modal
        open={creating || editing !== null}
        title={editing ? `Edit ${editing.name}` : 'Add customer'}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        submitLabel={editing ? 'Save' : 'Add Customer'}
        onSubmit={saveCustomer}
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
        <Field label="Segment">
          <input
            className={fieldClass}
            value={draft.segment}
            onChange={(event) => setDraft({ ...draft, segment: event.target.value })}
          />
        </Field>
        <Field label="Contact">
          <input
            className={fieldClass}
            value={draft.contact}
            onChange={(event) => setDraft({ ...draft, contact: event.target.value })}
          />
        </Field>
        <Field label="Phone">
          <input
            className={fieldClass}
            value={draft.phone}
            onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
          />
        </Field>
        {editing ? (
          <Field label="Status">
            <select
              className={fieldClass}
              value={draft.status}
              onChange={(event) =>
                setDraft({ ...draft, status: event.target.value as EntityStatus })
              }
            >
              {['Active', 'On Hold', 'Inactive'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
        ) : null}
      </Modal>
    </div>
  )
}
