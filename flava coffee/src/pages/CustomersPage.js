import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, Chip, SearchBar, StatusPill, statusTone, } from '../components/mobile/ui';
import { useOps } from '../store/OpsProvider';
export function CustomersPage() {
    const { data } = useOps();
    const customerList = data.customers;
    const [status, setStatus] = useState('All');
    const [query, setQuery] = useState('');
    const filtered = useMemo(() => {
        return customerList.filter((c) => {
            const matchStatus = status === 'All' || c.status === status;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                c.name.toLowerCase().includes(q) ||
                c.city.toLowerCase().includes(q);
            return matchStatus && matchQuery;
        });
    }, [customerList, status, query]);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Customers", subtitle: "B2B accounts", showBack: true }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx(SearchBar, { value: query, onChange: setQuery, placeholder: "Search customers..." }), _jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1", children: ['All', 'Active', 'On Hold', 'Inactive'].map((c) => (_jsx(Chip, { label: c, active: status === c, onClick: () => setStatus(c) }, c))) }), _jsx("div", { className: "space-y-2.5", children: filtered.map((c) => (_jsxs(Card, { className: "p-3.5", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: c.name }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [c.id, " \u00B7 ", c.city] })] }), _jsx(StatusPill, { label: c.status, tone: statusTone(c.status) })] }), _jsxs("div", { className: "mt-3 grid grid-cols-2 gap-2 text-xs", children: [_jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Contact" }), _jsx("p", { className: "font-semibold", children: c.contact })] }), _jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Credit limit" }), _jsx("p", { className: "font-semibold", children: c.creditLimit })] }), _jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Orders YTD" }), _jsx("p", { className: "font-semibold", children: c.ordersYtd })] }), _jsxs("div", { children: [_jsx("p", { className: "text-muted", children: "Outstanding" }), _jsx("p", { className: "font-semibold", children: c.outstanding })] })] })] }, c.id))) })] })] }));
}
