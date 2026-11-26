import { useMemo, useState } from 'react'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  Chip,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { useOps } from '../store/OpsProvider'

const steps = ['Picked', 'Dispatched', 'In Transit', 'Delivered']
const chips = ['All', 'Preparing', 'In Transit', 'Delivered']

function ProgressTracker({ step }: { step: number }) {
  return (
    <div className="mt-3">
      <div className="relative flex items-center justify-between px-1">
        <div className="absolute left-2 right-2 top-1/2 h-0.5 -translate-y-1/2 bg-border" />
        <div
          className="absolute left-2 top-1/2 h-0.5 -translate-y-1/2 bg-emerald-500 transition-all"
          style={{ width: `calc(${(step / (steps.length - 1)) * 100}% - 0.25rem)` }}
        />
        {steps.map((label, index) => {
          const done = index <= step
          return (
            <div key={label} className="relative z-10 flex flex-col items-center">
              <span
                className={`h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                  done ? 'bg-emerald-500' : 'bg-border'
                }`}
              />
            </div>
          )
        })}
      </div>
      <div className="mt-2 flex justify-between">
        {steps.map((label, index) => (
          <span
            key={label}
            className={`w-14 text-center text-[9px] font-medium ${
              index <= step ? 'text-emerald-700' : 'text-muted'
            }`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

export function DispatchPage() {
  const { data } = useOps()
  const dispatches = data.dispatches
  const [chip, setChip] = useState('All')

  const filtered = useMemo(() => {
    return dispatches.filter(
      (d) => chip === 'All' || d.status === chip,
    )
  }, [dispatches, chip])

  return (
    <div className="safe-bottom">
      <MobileHeader title="Dispatch & Tracking" subtitle="Shipment visibility" />

      <div className="space-y-3 px-4 py-4">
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
          {filtered.map((item) => (
            <Card key={item.id} className="p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold">{item.id}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {item.customer} · {item.city}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted">{item.orderId}</p>
                </div>
                <StatusPill label={item.status} tone={statusTone(item.status)} />
              </div>
              <ProgressTracker step={item.step} />
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
