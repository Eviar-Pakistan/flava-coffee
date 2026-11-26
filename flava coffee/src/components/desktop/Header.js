import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NotificationButton } from '../NotificationButton';
import { useOps } from '../../store/OpsProvider';
export function Header() {
    const navigate = useNavigate();
    const { setSalesQuery } = useOps();
    const [query, setQuery] = useState('');
    return (_jsxs("header", { className: "flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-white px-6", children: [_jsxs("form", { className: "relative w-full max-w-md", onSubmit: (event) => {
                    event.preventDefault();
                    setSalesQuery(query.trim());
                    navigate('/sales');
                }, children: [_jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" }), _jsx("input", { type: "search", value: query, onChange: (event) => setQuery(event.target.value), placeholder: "Search orders, customers, products...", className: "w-full rounded-lg border border-border bg-surface/60 py-2 pl-10 pr-3 text-sm outline-none placeholder:text-muted focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx(NotificationButton, {}), _jsxs("div", { className: "flex items-center gap-3 border-l border-border pl-4", children: [_jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700", children: "NM" }), _jsxs("div", { children: [_jsx("p", { className: "text-sm font-semibold text-ink", children: "National Manager" }), _jsx("p", { className: "text-xs text-muted", children: "All regions" })] })] })] })] }));
}
