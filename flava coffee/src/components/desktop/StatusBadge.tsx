import type {
  EntityStatus,
  InvoiceStatus,
  OrderStatus,
  StockStatus,
  WarehouseOpsStatus,
} from '../../data/mockData'

type Status =
  | OrderStatus
  | StockStatus
  | InvoiceStatus
  | EntityStatus
  | WarehouseOpsStatus

const styles: Record<Status, string> = {
  Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  Approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 ring-rose-200',
  'In Process': 'bg-sky-50 text-sky-700 ring-sky-200',
  Picked: 'bg-violet-50 text-violet-700 ring-violet-200',
  Dispatched: 'bg-blue-50 text-blue-700 ring-blue-200',
  Delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Invoiced: 'bg-slate-100 text-slate-700 ring-slate-200',
  'In Stock': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'Low Stock': 'bg-amber-50 text-amber-700 ring-amber-200',
  'Out of Stock': 'bg-rose-50 text-rose-700 ring-rose-200',
  Paid: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'Partially Paid': 'bg-amber-50 text-amber-700 ring-amber-200',
  Unpaid: 'bg-rose-50 text-rose-700 ring-rose-200',
  Overdue: 'bg-red-100 text-red-800 ring-red-200',
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Inactive: 'bg-slate-100 text-slate-600 ring-slate-200',
  'On Hold': 'bg-amber-50 text-amber-700 ring-amber-200',
  Invited: 'bg-sky-50 text-sky-700 ring-sky-200',
  Operational: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Maintenance: 'bg-amber-50 text-amber-700 ring-amber-200',
  'At Capacity': 'bg-rose-50 text-rose-700 ring-rose-200',
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {status}
    </span>
  )
}
