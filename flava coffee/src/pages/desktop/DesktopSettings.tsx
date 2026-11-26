import { useState } from 'react'
import {
  PageHeader,
  Panel,
  PrimaryButton,
  SelectField,
} from '../../components/desktop/ui'
import { useOps } from '../../store/OpsProvider'

export function DesktopSettings() {
  const { data, saveSettings } = useOps()
  const saved = data.settings
  const [orgName, setOrgName] = useState(saved.orgName)
  const [currency, setCurrency] = useState(saved.currency)
  const [tax, setTax] = useState(saved.tax)
  const [defaultWarehouse, setDefaultWarehouse] = useState(saved.defaultWarehouse)
  const [notifyOrders, setNotifyOrders] = useState(saved.notifyOrders)
  const [notifyLowStock, setNotifyLowStock] = useState(saved.notifyLowStock)
  const [notifyOverdue, setNotifyOverdue] = useState(saved.notifyOverdue)

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Organization preferences and system configuration."
        action={
          <PrimaryButton
            onClick={() =>
              saveSettings({
                orgName: orgName.trim() || saved.orgName,
                currency,
                tax,
                defaultWarehouse,
                notifyOrders,
                notifyLowStock,
                notifyOverdue,
              })
            }
          >
            Save Changes
          </PrimaryButton>
        }
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel className="p-5">
          <h2 className="text-sm font-semibold">Organization</h2>
          <p className="mt-1 text-xs text-muted">Brand and billing defaults</p>
          <div className="mt-4 space-y-4">
            <label className="block text-xs font-medium text-muted">
              Company name
              <input
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border px-3 py-2 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField
                label="Currency"
                value={currency}
                onChange={setCurrency}
                options={['PKR', 'USD', 'AED']}
              />
              <label className="flex min-w-[140px] flex-col gap-1 text-xs font-medium text-muted">
                Sales tax %
                <input
                  value={tax}
                  onChange={(e) => setTax(e.target.value)}
                  className="rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                />
              </label>
            </div>
            <SelectField
              label="Default warehouse"
              value={defaultWarehouse}
              onChange={setDefaultWarehouse}
              options={['Karachi (KHI)', 'Lahore (LHE)', 'Islamabad (ISB)']}
            />
          </div>
        </Panel>

        <Panel className="p-5">
          <h2 className="text-sm font-semibold">Notifications</h2>
          <p className="mt-1 text-xs text-muted">Email alerts for ops events</p>
          <div className="mt-4 space-y-3">
            {[
              {
                label: 'New order submitted',
                checked: notifyOrders,
                set: setNotifyOrders,
              },
              {
                label: 'Low stock threshold reached',
                checked: notifyLowStock,
                set: setNotifyLowStock,
              },
              {
                label: 'Invoice overdue',
                checked: notifyOverdue,
                set: setNotifyOverdue,
              },
            ].map((item) => (
              <label
                key={item.label}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-border px-4 py-3"
              >
                <span className="text-sm font-medium">{item.label}</span>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                  className="h-4 w-4 accent-brand-600"
                />
              </label>
            ))}
          </div>
        </Panel>

        <Panel className="p-5 xl:col-span-2">
          <h2 className="text-sm font-semibold">Cities & Coverage</h2>
          <p className="mt-1 text-xs text-muted">
            Active operating cities for Flava B2B coffee distribution
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {['Karachi', 'Lahore', 'Islamabad'].map((city) => (
              <div
                key={city}
                className="rounded-xl border border-border bg-surface/60 px-4 py-3"
              >
                <p className="font-semibold">{city}</p>
                <p className="mt-1 text-xs text-emerald-600">Enabled</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}
