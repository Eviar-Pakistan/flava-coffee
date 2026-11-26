import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  PrimaryButton,
  SecondaryButton,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { orderDetail } from '../data/mockData'
import { useOps } from '../store/OpsProvider'

const fallbackImage =
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=120&h=120&fit=crop'

export function OrderApprovalPage() {
  const navigate = useNavigate()
  const { orderId } = useParams()
  const { data, decideOrder } = useOps()
  const order = data.orders.find((item) => item.id === orderId)
  const [warehouse, setWarehouse] = useState(order?.warehouse || 'Karachi (KHI)')
  const [note, setNote] = useState(order?.note ?? '')

  if (!order) {
    return (
      <div className="safe-bottom">
        <MobileHeader title="Order Approval" subtitle="Not found" showBack />
        <div className="px-4 py-6">
          <Card className="p-4 text-sm text-muted">This order is no longer in the list.</Card>
        </div>
      </div>
    )
  }

  const items =
    order.id === orderDetail.id
      ? orderDetail.items
      : [
          {
            name: order.customer,
            detail: order.note || `${order.city} wholesale order`,
            amount: order.amount,
            image: fallbackImage,
          },
        ]

  const decide = (decision: 'Approved' | 'Rejected') => {
    decideOrder(order.id, decision, warehouse, note)
    navigate('/orders')
  }

  return (
    <div className="safe-bottom">
      <MobileHeader title="Order Approval" subtitle={order.id} showBack />

      <div className="space-y-4 px-4 py-4">
        <Card className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-ink">{order.customer}</p>
              <p className="mt-1 text-xs text-muted">
                Order {order.date} · {order.city}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-brand-700">{order.amount}</p>
              <div className="mt-1">
                <StatusPill label={order.status} tone={statusTone(order.status)} />
              </div>
            </div>
          </div>
        </Card>

        <div>
          <h2 className="mb-2 text-sm font-bold">Items</h2>
          <div className="space-y-2.5">
            {items.map((item) => (
              <Card key={item.name} className="flex items-center gap-3 p-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <p className="text-[11px] text-muted">{item.detail}</p>
                </div>
                <p className="text-xs font-bold">{item.amount}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold text-muted">
            Assign to Warehouse
            <select
              value={warehouse}
              onChange={(event) => setWarehouse(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-3 text-sm font-medium text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              <option>Karachi (KHI)</option>
              <option>Lahore (LHE)</option>
              <option>Islamabad (ISB)</option>
            </select>
          </label>

          <label className="block text-xs font-semibold text-muted">
            Internal Note (Optional)
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Add notes for warehouse team..."
              className="mt-1.5 w-full resize-none rounded-xl border border-border bg-white px-3.5 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <SecondaryButton onClick={() => decide('Rejected')}>Reject</SecondaryButton>
          <PrimaryButton onClick={() => decide('Approved')}>Approve & Assign</PrimaryButton>
        </div>
      </div>
    </div>
  )
}
