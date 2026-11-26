import { CheckCircle2, FileDown, Share2 } from 'lucide-react'
import { useState } from 'react'
import { MobileHeader } from '../components/mobile/MobileHeader'
import {
  Card,
  SegmentTabs,
  StatusPill,
  statusTone,
} from '../components/mobile/ui'
import { formatPkr, invoiceDetail } from '../data/mockData'
import { downloadPdf, shareText } from '../lib/download'
import { useOps } from '../store/OpsProvider'

export function InvoicePage() {
  const { data } = useOps()
  const receiptList = data.receipts
  const paymentList = data.payments
  const [tab, setTab] = useState('Invoices')
  const [shareNote, setShareNote] = useState('')
  const inv = invoiceDetail

  const lines = [
    data.settings.orgName,
    inv.id,
    `Status: ${inv.status}`,
    `Customer: ${inv.customer}`,
    `TIN: ${inv.tin}`,
    `Invoice date: ${inv.invoiceDate}`,
    `Due date: ${inv.dueDate}`,
    '',
    ...inv.items.map(
      (row) => `${row.product} x ${row.qty} = ${formatPkr(row.amount)}`,
    ),
    '',
    `Subtotal: ${formatPkr(inv.subtotal)}`,
    `Tax ${inv.taxRate}%: ${formatPkr(inv.tax)}`,
    `Total: ${formatPkr(inv.total)}`,
    `Paid: ${inv.paymentDate} · ${inv.paymentMethod}`,
  ]

  return (
    <div className="safe-bottom">
      <MobileHeader title="Invoice & Billing" subtitle="Documents & payments" showBack />

      <div className="space-y-3 px-4 py-4">
        <SegmentTabs
          tabs={['Invoices', 'Receipts', 'Payments']}
          active={tab}
          onChange={setTab}
        />

        {tab === 'Invoices' ? (
          <>
            <Card className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <StatusPill label={inv.status} tone="paid" />
                  <p className="mt-2 text-sm font-bold">{inv.id}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg border border-border p-2 text-muted"
                    aria-label="Download PDF"
                    onClick={() => downloadPdf(`${inv.id}.pdf`, lines)}
                  >
                    <FileDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-border p-2 text-muted"
                    aria-label="Share"
                    onClick={() => {
                      void shareText(inv.id, lines.join('\n'))
                        .then((result) =>
                          setShareNote(
                            result === 'shared'
                              ? 'Invoice shared.'
                              : 'Invoice copied. Paste it into a message.',
                          ),
                        )
                        .catch(() => setShareNote('Share was cancelled.'))
                    }}
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-muted">Customer</p>
                  <p className="mt-0.5 font-semibold">{inv.customer}</p>
                </div>
                <div>
                  <p className="text-muted">TIN</p>
                  <p className="mt-0.5 font-semibold">{inv.tin}</p>
                </div>
                <div>
                  <p className="text-muted">Invoice Date</p>
                  <p className="mt-0.5 font-semibold">{inv.invoiceDate}</p>
                </div>
                <div>
                  <p className="text-muted">Due Date</p>
                  <p className="mt-0.5 font-semibold">{inv.dueDate}</p>
                </div>
              </div>
              {shareNote ? <p className="mt-3 text-xs text-brand-700">{shareNote}</p> : null}
            </Card>

            <Card className="overflow-hidden">
              <div className="grid grid-cols-[1.4fr_0.5fr_0.8fr_0.9fr] gap-1 border-b border-border bg-surface px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-muted">
                <span>Product</span>
                <span>Qty</span>
                <span>Unit</span>
                <span className="text-right">Amount</span>
              </div>
              {inv.items.map((row) => (
                <div
                  key={row.product}
                  className="grid grid-cols-[1.4fr_0.5fr_0.8fr_0.9fr] gap-1 border-b border-border px-3 py-2.5 text-[11px] last:border-0"
                >
                  <span className="font-medium leading-tight">{row.product}</span>
                  <span>{row.qty}</span>
                  <span>{formatPkr(row.unit)}</span>
                  <span className="text-right font-semibold">
                    {formatPkr(row.amount)}
                  </span>
                </div>
              ))}
            </Card>

            <Card className="space-y-2 p-4 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{formatPkr(inv.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Sales Tax ({inv.taxRate}%)</span>
                <span>{formatPkr(inv.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-bold">
                <span>Total</span>
                <span>{formatPkr(inv.total)}</span>
              </div>
            </Card>

            <Card className="flex items-start gap-3 bg-emerald-50 p-4 ring-1 ring-emerald-100">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-sm font-bold text-emerald-800">Payment Received</p>
                <p className="mt-0.5 text-xs text-emerald-700">
                  {inv.paymentDate} · {inv.paymentMethod}
                </p>
              </div>
            </Card>
          </>
        ) : null}

        {tab === 'Receipts' ? (
          <div className="space-y-2.5">
            {receiptList.map((r) => (
              <Card key={r.id} className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold">{r.id}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {r.customer} · {r.invoiceId}
                    </p>
                  </div>
                  <StatusPill label="Paid" tone="paid" />
                </div>
                <div className="mt-3 flex justify-between text-xs">
                  <span className="font-semibold">{r.amount}</span>
                  <span className="text-muted">
                    {r.method} · {r.date}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        ) : null}

        {tab === 'Payments' ? (
          <div className="space-y-2.5">
            {paymentList.map((p) => (
              <Card key={p.id} className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold">{p.id}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {p.customer} · {p.toward}
                    </p>
                  </div>
                  <StatusPill label={p.status} tone={statusTone(p.status)} />
                </div>
                <div className="mt-3 flex justify-between text-xs">
                  <span className="font-semibold">{p.amount}</span>
                  <span className="text-muted">{p.date}</span>
                </div>
              </Card>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
