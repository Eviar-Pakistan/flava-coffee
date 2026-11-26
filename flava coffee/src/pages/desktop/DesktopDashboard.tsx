import {
  CityPerformanceChart,
  OrdersTrendChart,
} from '../../components/charts/Charts'
import { StatusBadge } from '../../components/desktop/StatusBadge'
import { PageHeader, Panel, StatCard } from '../../components/desktop/ui'
import { cityChartData, ordersTrend } from '../../data/mockData'
import { useOps } from '../../store/OpsProvider'

export function DesktopDashboard() {
  const { data } = useOps()
  const recentOrders = data.orders.slice(0, 5)

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of operations across all cities and warehouses."
        meta={
          <span className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-muted">
            Today, 27 nov 2026
          </span>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Orders" value="428" trend="+12%" trendUp hint="vs last month" />
        <StatCard label="Revenue" value="PKR 48.6M" trend="+18%" trendUp hint="vs last month" />
        <StatCard
          label="Pending Dispatches"
          value="16"
          trend="-36%"
          trendUp
          hint="vs last week"
        />
        <StatCard label="Warehouse Utilization" value="72%" hint="across 3 warehouses" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel className="p-5 xl:col-span-1">
          <h2 className="text-sm font-semibold text-ink">City Performance</h2>
          <p className="mt-1 text-xs text-muted">Orders vs revenue by city</p>
          <div className="mt-4">
            <CityPerformanceChart data={cityChartData} />
          </div>
        </Panel>

        <Panel className="p-5 xl:col-span-1">
          <h2 className="text-sm font-semibold text-ink">Orders Trend</h2>
          <p className="mt-1 text-xs text-muted">Total orders Nov–Apr</p>
          <div className="mt-4">
            <OrdersTrendChart data={ordersTrend} />
          </div>
        </Panel>

        <Panel className="xl:col-span-1">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Recent Orders</h2>
            <p className="mt-1 text-xs text-muted">Latest activity across cities</p>
          </div>
          <ul className="divide-y divide-border">
            {recentOrders.map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{order.id}</p>
                  <p className="truncate text-xs text-muted">
                    {order.customer} · {order.city}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
