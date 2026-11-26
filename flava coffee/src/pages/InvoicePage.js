import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CheckCircle2, FileDown, Share2 } from 'lucide-react';
import { useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, SegmentTabs, StatusPill, statusTone, } from '../components/mobile/ui';
import { formatPkr, invoiceDetail } from '../data/mockData';
import { downloadPdf, shareText } from '../lib/download';
import { useOps } from '../store/OpsProvider';
export function InvoicePage() {
    const { data } = useOps();
    const receiptList = data.receipts;
    const paymentList = data.payments;
    const [tab, setTab] = useState('Invoices');
    const [shareNote, setShareNote] = useState('');
    const inv = invoiceDetail;
    const lines = [
        data.settings.orgName,
        inv.id,
        `Status: ${inv.status}`,
        `Customer: ${inv.customer}`,
        `TIN: ${inv.tin}`,
        `Invoice date: ${inv.invoiceDate}`,
        `Due date: ${inv.dueDate}`,
        '',
        ...inv.items.map((row) => `${row.product} x ${row.qty} = ${formatPkr(row.amount)}`),
        '',
        `Subtotal: ${formatPkr(inv.subtotal)}`,
        `Tax ${inv.taxRate}%: ${formatPkr(inv.tax)}`,
        `Total: ${formatPkr(inv.total)}`,
        `Paid: ${inv.paymentDate} · ${inv.paymentMethod}`,
    ];
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Invoice & Billing", subtitle: "Documents & payments", showBack: true }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx(SegmentTabs, { tabs: ['Invoices', 'Receipts', 'Payments'], active: tab, onChange: setTab }), tab === 'Invoices' ? (_jsxs(_Fragment, { children: [_jsxs(Card, { className: "p-4", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx(StatusPill, { label: inv.status, tone: "paid" }), _jsx("p", { className: "mt-2 text-sm font-bold", children: inv.id })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "button", className: "rounded-lg border border-border p-2 text-muted", "aria-label": "Download PDF", onClick: () => downloadPdf(`${inv.id}.pdf`, lines), children: _jsx(FileDown, { className: "h-4 w-4" }) }), _jsx("button", { type: "button", className: "rounded-lg border border-border p-2 text-muted", "aria-label": "Share", onClick: () => {
                                                            void shareText(inv.id, lines.join('\n'))
                                                                .then((result) => setShareNote(result === 'shared'
                                                                ? 'Invoice shared.'
                                                                : 'Invoice copied. Paste it into a message.'))
                                                                .catch(() => setShareNote('Share was cancelled.'));
                                                        }, children: _jsx(Share2, { className: "h-4 w-4" }) })] })] }), _jsxs("div", { className: "mt-4 grid grid-cols-2 gap-3 text-xs", children: [_jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Customer" }), _jsx("p", { className: "mt-0.5 font-semibold", children: inv.customer })] }), _jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "TIN" }), _jsx("p", { className: "mt-0.5 font-semibold", children: inv.tin })] }), _jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Invoice Date" }), _jsx("p", { className: "mt-0.5 font-semibold", children: inv.invoiceDate })] }), _jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Due Date" }), _jsx("p", { className: "mt-0.5 font-semibold", children: inv.dueDate })] })] }), shareNote ? _jsx("p", { className: "mt-3 text-xs text-brand-700", children: shareNote }) : null] }), _jsxs(Card, { className: "overflow-hidden", children: [_jsxs("div", { className: "grid grid-cols-[1.4fr_0.5fr_0.8fr_0.9fr] gap-1 border-b border-border bg-surface px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-muted", children: [_jsx("span", { children: "Product" }), _jsx("span", { children: "Qty" }), _jsx("span", { children: "Unit" }), _jsx("span", { className: "text-right", children: "Amount" })] }), inv.items.map((row) => (_jsxs("div", { className: "grid grid-cols-[1.4fr_0.5fr_0.8fr_0.9fr] gap-1 border-b border-border px-3 py-2.5 text-[11px] last:border-0", children: [_jsx("span", { className: "font-medium leading-tight", children: row.product }), _jsx("span", { children: row.qty }), _jsx("span", { children: formatPkr(row.unit) }), _jsx("span", { className: "text-right font-semibold", children: formatPkr(row.amount) })] }, row.product)))] }), _jsxs(Card, { className: "space-y-2 p-4 text-sm", children: [_jsxs("div", { className: "flex justify-between text-muted", children: [_jsx("span", { children: "Subtotal" }), _jsx("span", { children: formatPkr(inv.subtotal) })] }), _jsxs("div", { className: "flex justify-between text-muted", children: [_jsxs("span", { children: ["Sales Tax (", inv.taxRate, "%)"] }), _jsx("span", { children: formatPkr(inv.tax) })] }), _jsxs("div", { className: "flex justify-between border-t border-border pt-2 text-base font-bold", children: [_jsx("span", { children: "Total" }), _jsx("span", { children: formatPkr(inv.total) })] })] }), _jsxs(Card, { className: "flex items-start gap-3 bg-emerald-50 p-4 ring-1 ring-emerald-100", children: [_jsx(CheckCircle2, { className: "mt-0.5 h-5 w-5 text-emerald-600" }), _jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold text-emerald-800", children: "Payment Received" }), _jsxs("p", { className: "mt-0.5 text-xs text-emerald-700", children: [inv.paymentDate, " \u00B7 ", inv.paymentMethod] })] })] })] })) : null, tab === 'Receipts' ? (_jsx("div", { className: "space-y-2.5", children: receiptList.map((r) => (_jsxs(Card, { className: "p-3.5", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: r.id }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [r.customer, " \u00B7 ", r.invoiceId] })] }), _jsx(StatusPill, { label: "Paid", tone: "paid" })] }), _jsxs("div", { className: "mt-3 flex justify-between text-xs", children: [_jsx("span", { className: "font-semibold", children: r.amount }), _jsxs("span", { className: "text-muted", children: [r.method, " \u00B7 ", r.date] })] })] }, r.id))) })) : null, tab === 'Payments' ? (_jsx("div", { className: "space-y-2.5", children: paymentList.map((p) => (_jsxs(Card, { className: "p-3.5", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: p.id }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [p.customer, " \u00B7 ", p.toward] })] }), _jsx(StatusPill, { label: p.status, tone: statusTone(p.status) })] }), _jsxs("div", { className: "mt-3 flex justify-between text-xs", children: [_jsx("span", { className: "font-semibold", children: p.amount }), _jsx("span", { className: "text-muted", children: p.date })] })] }, p.id))) })) : null] })] }));
}
