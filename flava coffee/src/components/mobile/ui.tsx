import type { ReactNode } from 'react'

type StatusTone = 'pending' | 'approved' | 'process' | 'stock' | 'low' | 'transit' | 'delivered' | 'paid'

const tones: Record<StatusTone, string> = {
  pending: 'bg-amber-50 text-amber-700',
  approved: 'bg-emerald-50 text-emerald-700',
  process: 'bg-sky-50 text-sky-700',
  stock: 'bg-emerald-50 text-emerald-700',
  low: 'bg-amber-50 text-amber-700',
  transit: 'bg-sky-50 text-sky-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  paid: 'bg-emerald-50 text-emerald-700',
}

export function StatusPill({
  label,
  tone,
}: {
  label: string
  tone: StatusTone
}) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tones[tone]}`}>
      {label}
    </span>
  )
}

export function statusTone(status: string): StatusTone {
  switch (status) {
    case 'Pending':
    case 'Preparing':
    case 'On Hold':
    case 'Invited':
      return 'pending'
    case 'Approved':
    case 'In Stock':
    case 'Delivered':
    case 'Paid':
    case 'Active':
    case 'Operational':
      return status === 'Paid' ? 'paid' : status === 'In Stock' || status === 'Active' || status === 'Operational' ? 'stock' : 'delivered'
    case 'In Process':
    case 'In Transit':
      return status === 'In Transit' ? 'transit' : 'process'
    case 'Low Stock':
    case 'Maintenance':
    case 'Partially Paid':
      return 'low'
    case 'Rejected':
    case 'Inactive':
    case 'At Capacity':
    case 'Unpaid':
    case 'Overdue':
      return 'pending'
    default:
      return 'process'
  }
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`rounded-2xl border border-border bg-white shadow-sm ${className}`}>
      {children}
    </div>
  )
}

export function Chip({
  label,
  active,
  onClick,
}: {
  label: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? 'bg-brand-600 text-white'
          : 'bg-white text-muted ring-1 ring-border'
      }`}
    >
      {label}
    </button>
  )
}

export function PrimaryButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm active:bg-brand-700 ${className}`}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-white px-4 py-3.5 text-sm font-semibold text-ink active:bg-surface ${className}`}
    >
      {children}
    </button>
  )
}

export function SearchBar({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
    />
  )
}

export function SegmentTabs({
  tabs,
  active,
  onChange,
}: {
  tabs: string[]
  active: string
  onChange: (tab: string) => void
}) {
  return (
    <div className="flex gap-1 rounded-xl bg-surface p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition ${
            active === tab ? 'bg-white text-ink shadow-sm' : 'text-muted'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
