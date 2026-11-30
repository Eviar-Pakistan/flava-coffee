import { useState } from 'react'
import {
  PageHeader,
  Panel,
  PrimaryButton,
} from '../../components/desktop/ui'
import { useOps } from '../../store/OpsProvider'

export function DesktopSettings() {
  const { data, saveSettings } = useOps()
  const [notifyOrders, setNotifyOrders] = useState(data.settings.notifyOrders)
  const [notifyLowStock, setNotifyLowStock] = useState(data.settings.notifyLowStock)
  const [notifyOverdue, setNotifyOverdue] = useState(data.settings.notifyOverdue)

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Alerts and operating cities."
        action={
          <PrimaryButton
            onClick={() =>
              saveSettings({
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
