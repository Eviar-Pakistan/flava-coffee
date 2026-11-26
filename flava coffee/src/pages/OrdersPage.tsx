import { Plus, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Field, fieldClass } from '../components/Modal'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  Chip,
  PrimaryButton,
  SearchBar,
  SegmentTabs,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { productCatalog } from '../data/mockData'
import { money, useOps } from '../store/OpsProvider'

const chips = ['All', 'Pending', 'Approved', 'In Process']

export function OrdersPage() {
  const { data, addOrder } = useOps()
  const mobileOrders = data.orders
  const customerList = data.customers
  const [tab, setTab] = useState('Orders')
  const [chip, setChip] = useState('All')
  const [city, setCity] = useState('All')
  const [query, setQuery] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [customer, setCustomer] = useState(data.customers[0]?.name ?? '')
  const [orderCity, setOrderCity] = useState('Karachi')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [formError, setFormError] = useState('')

  const filteredOrders = useMemo(() => {
    return mobileOrders.filter((order) => {
      const matchChip = chip === 'All' || order.status === chip
      const matchCity = city === 'All' || order.city === city
      const q = query.toLowerCase()
      const matchQuery =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.customer.toLowerCase().includes(q)
      return matchChip && matchCity && matchQuery
    })
  }, [mobileOrders, chip, city, query])

  const filteredCustomers = useMemo(() => {
    const q = query.toLowerCase()
    return customerList.filter((c) => {
      const matchCity = city === 'All' || c.city === city
      return (
        matchCity &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q))
      )
    })
  }, [customerList, city, query])

  const filteredProducts = useMemo(() => {
    const q = query.toLowerCase()
    return productCatalog.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="safe-bottom">
      <MobileHeader title="Sales & Orders" subtitle="Manage B2B coffee orders" />

      <div className="space-y-3 px-4 py-4">
        <SegmentTabs
          tabs={['Orders', 'Customers', 'Products']}
          active={tab}
          onChange={(next) => {
            setTab(next)
            setQuery('')
          }}
        />

        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={
                tab === 'Orders'
                  ? 'Search orders...'
                  : tab === 'Customers'
                    ? 'Search customers...'
                    : 'Search products...'
              }
            />
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            className={`rounded-xl border p-2.5 ${
              filtersOpen || city !== 'All'
                ? 'border-brand-600 bg-brand-50 text-brand-700'
                : 'border-border bg-white text-muted'
            }`}
            aria-label="Filter"
            aria-pressed={filtersOpen}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {filtersOpen ? (
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4">
            {['All', 'Karachi', 'Lahore', 'Islamabad'].map((item) => (
              <Chip
                key={item}
                label={item === 'All' ? 'All cities' : item}
                active={city === item}
                onClick={() => setCity(item)}
              />
            ))}
          </div>
        ) : null}

        {tab === 'Orders' ? (
          <>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              {chips.map((c) => (
                <Chip
                  key={c}
                  label={c}
                  active={chip === c}
                  onClick={() => setChip(c)}
                />
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredOrders.map((order) => (
                <Link key={order.id} to={`/orders/${order.id}`}>
                  <Card className="mb-2.5 p-3.5 active:bg-slate-50">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-ink">{order.id}</p>
                        <p className="mt-0.5 text-xs text-muted">
                          {order.customer} · {order.city}
                        </p>
                      </div>
                      <StatusPill label={order.status} tone={statusTone(order.status)} />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="font-bold text-ink">{order.amount}</span>
                      <span className="text-muted">{order.date}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {creating ? (
              <Card className="space-y-3 p-4">
                <Field label="Customer">
                  <select
                    className={fieldClass}
                    value={customer}
                    onChange={(event) => setCustomer(event.target.value)}
                  >
                    {customerList.map((item) => (
                      <option key={item.id}>{item.name}</option>
                    ))}
                  </select>
                </Field>
                <Field label="City">
                  <select
                    className={fieldClass}
                    value={orderCity}
                    onChange={(event) => setOrderCity(event.target.value)}
                  >
                    {['Karachi', 'Lahore', 'Islamabad'].map((item) => (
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
                    placeholder="240000"
                  />
                </Field>
                <Field label="Products / bags">
                  <textarea
                    className={fieldClass}
                    rows={3}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Ethiopia Yirgacheffe — 20 bags"
                  />
                </Field>
                {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
                <PrimaryButton
                  onClick={() => {
                    const value = Number(amount)
                    if (!customer || !Number.isFinite(value) || value <= 0) {
                      setFormError('Enter an amount greater than zero.')
                      return
                    }
                    setFormError('')
                    addOrder({ customer, city: orderCity, amount: money(value), note })
                    setAmount('')
                    setNote('')
                    setCreating(false)
                    setChip('Pending')
                  }}
                >
                  Submit Order
                </PrimaryButton>
              </Card>
            ) : (
              <PrimaryButton className="mt-2" onClick={() => setCreating(true)}>
                <Plus className="h-4 w-4" />
                New Order
              </PrimaryButton>
            )}
          </>
        ) : null}

        {tab === 'Customers' ? (
          <div className="space-y-2.5">
            {filteredCustomers.map((c) => (
              <Card key={c.id} className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {c.segment} · {c.city}
                    </p>
                  </div>
                  <StatusPill label={c.status} tone={statusTone(c.status)} />
                </div>
                <div className="mt-3 flex justify-between text-xs">
                  <span className="text-muted">{c.ordersYtd} orders YTD</span>
                  <span className="font-semibold">{c.outstanding} due</span>
                </div>
              </Card>
            ))}
          </div>
        ) : null}

        {tab === 'Products' ? (
          <div className="space-y-2.5">
            {filteredProducts.map((p) => (
              <Card key={p.sku} className="flex items-center gap-3 p-3">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold">{p.name}</p>
                    <StatusPill label={p.status} tone={statusTone(p.status)} />
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {p.category} · {p.priceKg}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
