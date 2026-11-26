import { useState } from 'react'
import { MobileHeader } from '../components/mobile/MobileHeader'
import { Card, PrimaryButton } from '../components/mobile/ui'
import { useOps } from '../store/OpsProvider'

export function SettingsPage() {
  const { data, saveSettings } = useOps()
  const [orgName, setOrgName] = useState(data.settings.orgName)
  const [notifyOrders, setNotifyOrders] = useState(data.settings.notifyOrders)
  const [notifyStock, setNotifyStock] = useState(data.settings.notifyLowStock)

  return (
    <div className="safe-bottom">
      <MobileHeader title="Settings" subtitle="Preferences & profile" showBack />

      <div className="space-y-3 px-4 py-4">
        <Card className="space-y-3 p-4">
          <p className="text-sm font-bold">Organization</p>
          <label className="block text-xs font-medium text-muted">
            Company name
            <input
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-surface px-3 py-2">
              <p className="text-muted">Currency</p>
              <p className="mt-0.5 font-semibold">{data.settings.currency}</p>
            </div>
            <div className="rounded-xl bg-surface px-3 py-2">
              <p className="text-muted">Sales tax</p>
              <p className="mt-0.5 font-semibold">{data.settings.tax}%</p>
            </div>
          </div>
        </Card>

        <Card className="space-y-2 p-4">
          <p className="text-sm font-bold">Alerts</p>
          {[
            {
              label: 'New order alerts',
              checked: notifyOrders,
              set: setNotifyOrders,
            },
            {
              label: 'Low stock alerts',
              checked: notifyStock,
              set: setNotifyStock,
            },
          ].map((item) => (
            <label
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-border px-3 py-3"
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
        </Card>

        <Card className="p-4">
          <p className="text-sm font-bold">Signed in as</p>
          <p className="mt-1 text-xs text-muted">National Manager · All regions</p>
          <p className="mt-2 text-sm font-semibold">nida@flava.pk</p>
        </Card>

        <PrimaryButton
          onClick={() =>
            saveSettings({
              orgName: orgName.trim() || data.settings.orgName,
              notifyOrders,
              notifyLowStock: notifyStock,
            })
          }
        >
          Save Changes
        </PrimaryButton>
      </div>
    </div>
  )
}
