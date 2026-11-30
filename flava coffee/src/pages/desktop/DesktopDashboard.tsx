import { ChevronDown } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CityPerformanceChart, OrdersTrendChart } from '../../components/charts/Charts'
import { StatusBadge } from '../../components/desktop/StatusBadge'
import { PageHeader, Panel, SelectField, StatCard } from '../../components/desktop/ui'
import {
  currentDate,
  displayDate,
  matchesDateRange,
  orderDue,
  orderTiming,
  parseDisplayDate,
  stockWarehouseCode,
  useOps,
  type OrderRecord,
} from '../../store/OpsProvider'

function lateReason(order: OrderRecord) {
  const due = orderDue(order)
  const dueLabel = due ? displayDate(due) : 'the required date'
  const fulfilled = order.status === 'Delivered' || order.status === 'Invoiced'
  if (fulfilled) return `${order.status} on ${order.date}, after the required date of ${dueLabel}.`
  return `Still ${order.status.toLowerCase()}. The required date of ${dueLabel} has passed.`
}

function onTimeReason(order: OrderRecord) {
  const due = orderDue(order)
  const dueLabel = due ? displayDate(due) : 'the required date'
  return `${order.status} on ${order.date}, by the required date of ${dueLabel}.`
}

function OrderCountCard({
  label,
  value,
  hint,
  orders,
  reason,
  open,
  onToggle,
}: {
  label: string
  value: string
  hint: string
  orders: OrderRecord[]
  reason: (order: OrderRecord) => string
  open: boolean
  onToggle: () => void
}) {
  return (
    <div className={open ? 'relative z-30 h-full' : 'relative h-full'}>
      <button
        type="button"
        className="flex h-full w-full items-start justify-between gap-3 rounded-xl border border-border bg-white p-5 text-left shadow-sm"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="flex h-full flex-1 flex-col">
          <span className="block text-sm font-medium text-muted">{label}</span>
          <span className="mt-2 block text-2xl font-semibold tracking-tight text-ink">{value}</span>
          <span className="mt-auto block pt-2 text-xs text-muted">{hint}</span>
        </span>
        <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-72 overflow-y-auto rounded-xl border border-border bg-white shadow-lg">
          {orders.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted">No orders in this filter.</p>
          ) : (
            <ul className="divide-y divide-border">
              {orders.map((order) => (
                <li key={order.id} className="px-4 py-3">
                  <p className="text-sm font-semibold text-ink">{order.customer}</p>
                  <p className="text-xs text-muted">
                    {order.id}
                    {order.city ? ` · ${order.city}` : ''}
                  </p>
                  <p className="mt-1 text-xs text-ink">{reason(order)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  )
}

export function DesktopDashboard() {
  const { data } = useOps()
  const [city, setCity] = useState('All Cities')
  const [warehouse, setWarehouse] = useState('All Warehouses')
  const [dateRange, setDateRange] = useState('Last 30 days')
  const [openCard, setOpenCard] = useState<'on-time' | 'late' | null>(null)

  const cities = useMemo(
    () => Array.from(new Set(data.warehouses.map((item) => item.city))),
    [data.warehouses],
  )

  const selectedWarehouse = data.warehouses.find((item) => item.code === warehouse)

  const orders = useMemo(() => {
    return data.orders.filter((order) => {
      const matchCity = city === 'All Cities' || order.city === city
      const matchDate = dateRange === 'All dates' || matchesDateRange(order.date, dateRange)
      const matchWarehouse =
        warehouse === 'All Warehouses' ||
        order.warehouse === warehouse ||
        order.warehouse === selectedWarehouse?.name ||
        (!order.warehouse && order.city === selectedWarehouse?.city)
      return matchCity && matchDate && matchWarehouse
    })
  }, [data.orders, city, dateRange, warehouse, selectedWarehouse])

  const sites = data.warehouses.filter((item) => {
    const matchCity = city === 'All Cities' || item.city === city
    const matchWarehouse = warehouse === 'All Warehouses' || item.code === warehouse
    return matchCity && matchWarehouse
  })

  const onTime = orders.filter((order) => orderTiming(order) === 'on-time')
  const late = orders.filter((order) => orderTiming(order) === 'late')
  const pendingDispatches = data.dispatches.filter((item) => {
    const matchCity =
      city === 'All Cities' && warehouse === 'All Warehouses'
        ? true
        : item.city === (selectedWarehouse?.city ?? city)
    return item.status !== 'Delivered' && (city === 'All Cities' || matchCity)
  })

  const bags = data.desktopInventory.reduce((sum, item) => {
    const code = stockWarehouseCode(item, data.warehouses)
    return sites.some((site) => site.code === code) ? sum + item.bags : sum
  }, 0)
  const capacity = sites.reduce((sum, site) => sum + site.capacityBags, 0)
  const cityOrders = cities
    .map((name) => ({
      city: name,
      orders: orders.filter((order) => order.city === name).length,
      revenue: 0,
    }))
    .filter((item) => city === 'All Cities' || item.city === city)

  const trend = useMemo(() => {
    const today = currentDate()
    const buckets: { label: string; start: Date; end: Date }[] = []
    if (dateRange === 'Last 7 days' || dateRange === 'Last 30 days') {
      const days = dateRange === 'Last 7 days' ? 7 : 30
      for (let offset = days; offset >= 0; offset -= 1) {
        const day = new Date(today)
        day.setDate(today.getDate() - offset)
        buckets.push({ label: displayDate(day).replace(` ${day.getFullYear()}`, ''), start: day, end: day })
      }
    } else if (dateRange === 'This quarter') {
      const startMonth = Math.floor(today.getMonth() / 3) * 3
      for (let month = startMonth; month <= today.getMonth(); month += 1) {
        buckets.push({
          label: displayDate(new Date(today.getFullYear(), month, 1)).split(' ')[1],
          start: new Date(today.getFullYear(), month, 1),
          end: new Date(today.getFullYear(), month + 1, 0),
        })
      }
    } else {
      const dated = orders
        .map((order) => parseDisplayDate(order.date))
        .filter((date): date is Date => date !== null)
        .sort((left, right) => left.getTime() - right.getTime())
      if (dated.length > 0) {
        const cursor = new Date(dated[0].getFullYear(), dated[0].getMonth(), 1)
        const last = new Date(today.getFullYear(), today.getMonth(), 1)
        while (cursor <= last) {
          buckets.push({
            label: displayDate(cursor).split(' ')[1],
            start: new Date(cursor),
            end: new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0),
          })
          cursor.setMonth(cursor.getMonth() + 1)
        }
      }
    }
    return buckets.map((bucket) => ({
      month: bucket.label,
      orders: orders.filter((order) => {
        const parsed = parseDisplayDate(order.date)
        if (!parsed) return false
        const start = new Date(bucket.start.getFullYear(), bucket.start.getMonth(), bucket.start.getDate())
        const end = new Date(bucket.end.getFullYear(), bucket.end.getMonth(), bucket.end.getDate(), 23, 59, 59)
        return parsed >= start && parsed <= end
      }).length,
    }))
  }, [orders, dateRange])

  const recentOrders = [...orders].sort((left, right) => {
    const leftTime = parseDisplayDate(left.date)?.getTime() ?? 0
    const rightTime = parseDisplayDate(right.date)?.getTime() ?? 0
    return rightTime - leftTime
  })

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Orders fulfilled on time, and the ones that are late."
        meta={
          <span className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-muted">
            Today, {displayDate()}
          </span>
        }
      />

      <div className="mb-6 flex flex-wrap items-end gap-3">
        <SelectField
          label="Date"
          value={dateRange}
          onChange={setDateRange}
          options={['Last 7 days', 'Last 30 days', 'This quarter', 'All dates']}
        />
        <SelectField
          label="City"
          value={city}
          onChange={setCity}
          options={['All Cities', ...cities]}
        />
        <SelectField
          label="Warehouse"
          value={warehouse}
          onChange={setWarehouse}
          options={['All Warehouses', ...data.warehouses.map((item) => item.code)]}
        />
      </div>

      <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Orders" value={String(orders.length)} hint="in this filter" />
        <OrderCountCard
          label="On time"
          value={String(onTime.length)}
          hint="delivered by the required date"
          orders={onTime}
          reason={onTimeReason}
          open={openCard === 'on-time'}
          onToggle={() => setOpenCard((current) => (current === 'on-time' ? null : 'on-time'))}
        />
        <OrderCountCard
          label="Late"
          value={String(late.length)}
          hint="missed the required date"
          orders={late}
          reason={lateReason}
          open={openCard === 'late'}
          onToggle={() => setOpenCard((current) => (current === 'late' ? null : 'late'))}
        />
        <StatCard
          label="Warehouse Utilization"
          value={capacity > 0 ? `${Math.round((bags / capacity) * 100)}%` : '0%'}
          hint={pendingDispatches.length ? `${pendingDispatches.length} dispatches still open` : 'no open dispatches'}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel className="p-5">
          <h2 className="text-sm font-semibold text-ink">Orders Trend</h2>
          <p className="mt-1 text-xs text-muted">Orders in {dateRange.toLowerCase()}</p>
          <div className="mt-4">
            {trend.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted">No orders in this filter.</p>
            ) : (
              <OrdersTrendChart data={trend} />
            )}
          </div>
        </Panel>
        <Panel>
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Recent Orders</h2>
            <p className="mt-1 text-xs text-muted">
              {recentOrders.length} orders in {dateRange.toLowerCase()}
            </p>
          </div>
          {recentOrders.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted">No orders in this filter.</p>
          ) : (
            <ul key={dateRange} className="flava-swap max-h-80 divide-y divide-border overflow-y-auto">
              {recentOrders.map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{order.id}</p>
                    <p className="truncate text-xs text-muted">
                      {order.customer} · {order.city} · {order.date}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <Panel className="mt-6 p-5">
        <h2 className="text-sm font-semibold text-ink">Orders by city</h2>
        <p className="mt-1 text-xs text-muted">Orders in the current filter</p>
        <div className="mt-4">
          <CityPerformanceChart data={cityOrders} />
        </div>
      </Panel>
    </div>
  )
}
