import { Truck } from 'lucide-react'
import { DeliveryRing, SparkBar, SparkLine } from '../components/charts/Charts'
import { MobileHeader } from '../components/mobile/MobileHeader'
import { Card } from '../components/mobile/ui'
import {
  cityPerformance,
  sparkOrders,
  sparkRevenue,
} from '../data/mockData'
import { orderTiming, useOps } from '../store/OpsProvider'

export function HomePage() {
  const { data } = useOps()

  return (
    <div className="safe-bottom">
      <MobileHeader
        title={data.settings.orgName}
        subtitle="Good Morning. Great Coffee Moves Further."
      />

      <div className="space-y-4 px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-muted">Total Orders</p>
                <p className="mt-1 text-xl font-bold tracking-tight">428</p>
                <p className="mt-1 text-[11px] font-semibold text-emerald-600">+12%</p>
              </div>
              <SparkBar data={sparkOrders} />
            </div>
          </Card>

          <Card className="p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-muted">Late orders</p>
                <p className="mt-1 text-xl font-bold tracking-tight">
                  {data.orders.filter((order) => orderTiming(order) === 'late').length}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-rose-600">past the required date</p>
              </div>
              <SparkBar data={sparkRevenue} color="#10b981" />
            </div>
          </Card>

          <Card className="p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-muted">On-Time Delivery</p>
                <p className="mt-1 text-xl font-bold tracking-tight">92%</p>
                <p className="mt-1 text-[11px] font-semibold text-emerald-600">+6%</p>
              </div>
              <DeliveryRing value={92} />
            </div>
          </Card>

          <Card className="p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-muted">Pending Dispatches</p>
                <p className="mt-1 text-xl font-bold tracking-tight">16</p>
                <p className="mt-1 text-[11px] font-semibold text-rose-600">-30%</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Truck className="h-5 w-5" />
              </div>
            </div>
          </Card>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">City Performance</h2>
            <span className="text-[11px] font-medium text-brand-600">View all</span>
          </div>
          <div className="space-y-2.5">
            {cityPerformance.map((city) => (
              <Card key={city.city} className="flex items-center gap-3 p-3.5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink">{city.city}</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {city.orders} orders
                  </p>
                </div>
                <SparkLine data={city.spark} />
                <span className="text-xs font-bold text-emerald-600">{city.growth}</span>
              </Card>
            ))}
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="relative h-28">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=320&fit=crop"
              alt="Imported roasted coffee beans"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <p className="text-sm font-bold text-white">Imported Roasted Coffee Beans</p>
              <p className="text-[11px] text-white/80">Fresh arrivals across all warehouses</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
