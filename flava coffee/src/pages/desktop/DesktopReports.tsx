import { Download } from 'lucide-react'
import { useState } from 'react'
import {
  CityPerformanceChart,
  OrdersTrendChart,
} from '../../components/charts/Charts'
import {
  DataTable,
  PageHeader,
  Panel,
  PrimaryButton,
  SelectField,
  StatCard,
  Tabs,
} from '../../components/desktop/ui'
import {
  cityChartData,
  ordersTrend,
  reportByCity,
  reportSummary,
} from '../../data/mockData'
import { downloadCsv, downloadPdf } from '../../lib/download'
import { stockWarehouseCode, useOps } from '../../store/OpsProvider'

const tabs = ['Overview', 'By City', 'Exports']

export function DesktopReports() {
  const { data } = useOps()
  const [activeTab, setActiveTab] = useState('Overview')
  const [period, setPeriod] = useState('Last 30 days')

  const exportSummary = () => {
    downloadPdf(`flava-report-${period.replace(/\s+/g, '-').toLowerCase()}.pdf`, [
      'Flava Coffee Operations',
      `Report period: ${period}`,
      '',
      ...reportSummary.map((item) => `${item.title}: ${item.value} (${item.change})`),
      '',
      ...reportByCity.map(
        (row) => `${row.city}: ${row.orders} orders, ${row.revenue}, fulfillment ${row.fulfillment}`,
      ),
      '',
      `Open orders in the system: ${data.orders.length}`,
      `Customers: ${data.customers.length}`,
    ])
  }

  const downloads: Record<string, () => void> = {
    'Sales by city (CSV)': () =>
      downloadCsv('sales-by-city.csv', [
        ['City', 'Orders', 'Revenue', 'Fulfillment', 'Returns'],
        ...reportByCity.map((row) => [
          row.city,
          String(row.orders),
          row.revenue,
          row.fulfillment,
          row.returns,
        ]),
      ]),
    'Warehouse utilization (PDF)': () =>
      downloadPdf('warehouse-utilization.pdf', [
        'Warehouse utilization',
        `Period: ${period}`,
        '',
        ...data.warehouses.map(
          (warehouse) =>
            `${warehouse.code} ${warehouse.name}: ${data.desktopInventory.reduce((sum, item) => (stockWarehouseCode(item, data.warehouses) === warehouse.code ? sum + item.bags : sum), 0)} / ${warehouse.capacityBags} bags`,
        ),
      ]),
    'Customer ledger snapshot (XLSX)': () =>
      downloadCsv('customer-ledger.csv', [
        ['ID', 'Customer', 'City', 'Outstanding', 'Status'],
        ...data.customers.map((customer) => [
          customer.id,
          customer.name,
          customer.city,
          customer.outstanding,
          customer.status,
        ]),
      ]),
    'Dispatch SLA report (PDF)': () =>
      downloadPdf('dispatch-sla.pdf', [
        'Dispatch SLA',
        `Period: ${period}`,
        '',
        ...data.dispatches.map(
          (item) => `${item.id} ${item.customer} ${item.city} ${item.status}`,
        ),
      ]),
  }

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Operational and financial performance across cities."
        action={
          <PrimaryButton onClick={exportSummary}>
            <Download className="h-4 w-4" />
            Export PDF
          </PrimaryButton>
        }
        meta={
          <SelectField
            label="Period"
            value={period}
            onChange={setPeriod}
            options={['Last 7 days', 'Last 30 days', 'This quarter', 'YTD']}
          />
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reportSummary.map((item) => (
          <StatCard
            key={item.title}
            label={item.title}
            value={item.value}
            trend={item.change}
            trendUp={item.up}
            hint={item.detail}
          />
        ))}
      </div>

      <Panel>
        <div className="px-4 pt-2">
          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        </div>

        {activeTab === 'Overview' ? (
          <div className="grid gap-6 p-5 lg:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold">City Performance</h2>
              <p className="mt-1 text-xs text-muted">Orders vs revenue ({period})</p>
              <div className="mt-4">
                <CityPerformanceChart data={cityChartData} />
              </div>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Orders Trend</h2>
              <p className="mt-1 text-xs text-muted">Volume trajectory</p>
              <div className="mt-4">
                <OrdersTrendChart data={ordersTrend} />
              </div>
            </div>
          </div>
        ) : activeTab === 'By City' ? (
          <DataTable
            rows={reportByCity}
            rowKey={(row) => row.city}
            columns={[
              {
                key: 'city',
                header: 'City',
                render: (row) => <span className="font-semibold">{row.city}</span>,
              },
              { key: 'orders', header: 'Orders', render: (row) => row.orders },
              { key: 'revenue', header: 'Revenue', render: (row) => row.revenue },
              {
                key: 'fulfillment',
                header: 'Fulfillment',
                render: (row) => row.fulfillment,
              },
              { key: 'returns', header: 'Returns', render: (row) => row.returns },
            ]}
          />
        ) : (
          <div className="space-y-3 p-6">
            {[
              'Sales by city (CSV)',
              'Warehouse utilization (PDF)',
              'Customer ledger snapshot (XLSX)',
              'Dispatch SLA report (PDF)',
            ].map((label) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-border px-4 py-3"
              >
                <p className="text-sm font-medium">{label}</p>
                <button
                  type="button"
                  onClick={() => downloads[label]?.()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  )
}
