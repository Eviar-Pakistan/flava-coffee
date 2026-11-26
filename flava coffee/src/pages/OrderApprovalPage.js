import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, PrimaryButton, SecondaryButton, StatusPill, statusTone, } from '../components/mobile/ui';
import { orderDetail } from '../data/mockData';
import { useOps } from '../store/OpsProvider';
const fallbackImage = 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=120&h=120&fit=crop';
export function OrderApprovalPage() {
    const navigate = useNavigate();
    const { orderId } = useParams();
    const { data, decideOrder } = useOps();
    const order = data.orders.find((item) => item.id === orderId);
    const [warehouse, setWarehouse] = useState(order?.warehouse || 'Karachi (KHI)');
    const [note, setNote] = useState(order?.note ?? '');
    if (!order) {
        return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Order Approval", subtitle: "Not found", showBack: true }), _jsx("div", { className: "px-4 py-6", children: _jsx(Card, { className: "p-4 text-sm text-muted", children: "This order is no longer in the list." }) })] }));
    }
    const items = order.id === orderDetail.id
        ? orderDetail.items
        : [
            {
                name: order.customer,
                detail: order.note || `${order.city} wholesale order`,
                amount: order.amount,
                image: fallbackImage,
            },
        ];
    const decide = (decision) => {
        decideOrder(order.id, decision, warehouse, note);
        navigate('/orders');
    };
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Order Approval", subtitle: order.id, showBack: true }), _jsxs("div", { className: "space-y-4 px-4 py-4", children: [_jsx(Card, { className: "p-4", children: _jsxs("div", { className: "flex items-start justify-between gap-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold text-ink", children: order.customer }), _jsxs("p", { className: "mt-1 text-xs text-muted", children: ["Order ", order.date, " \u00B7 ", order.city] })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "text-sm font-bold text-brand-700", children: order.amount }), _jsx("div", { className: "mt-1", children: _jsx(StatusPill, { label: order.status, tone: statusTone(order.status) }) })] })] }) }), _jsxs("div", { children: [_jsx("h2", { className: "mb-2 text-sm font-bold", children: "Items" }), _jsx("div", { className: "space-y-2.5", children: items.map((item) => (_jsxs(Card, { className: "flex items-center gap-3 p-3", children: [_jsx("img", { src: item.image, alt: item.name, className: "h-12 w-12 rounded-xl object-cover" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "truncate text-sm font-semibold", children: item.name }), _jsx("p", { className: "text-[11px] text-muted", children: item.detail })] }), _jsx("p", { className: "text-xs font-bold", children: item.amount })] }, item.name))) })] }), _jsxs("div", { className: "space-y-3", children: [_jsxs("label", { className: "block text-xs font-semibold text-muted", children: ["Assign to Warehouse", _jsxs("select", { value: warehouse, onChange: (event) => setWarehouse(event.target.value), className: "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-3 text-sm font-medium text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100", children: [_jsx("option", { children: "Karachi (KHI)" }), _jsx("option", { children: "Lahore (LHE)" }), _jsx("option", { children: "Islamabad (ISB)" })] })] }), _jsxs("label", { className: "block text-xs font-semibold text-muted", children: ["Internal Note (Optional)", _jsx("textarea", { value: note, onChange: (event) => setNote(event.target.value), rows: 3, placeholder: "Add notes for warehouse team...", className: "mt-1.5 w-full resize-none rounded-xl border border-border bg-white px-3.5 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100" })] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3 pt-1", children: [_jsx(SecondaryButton, { onClick: () => decide('Rejected'), children: "Reject" }), _jsx(PrimaryButton, { onClick: () => decide('Approved'), children: "Approve & Assign" })] })] })] }));
}
