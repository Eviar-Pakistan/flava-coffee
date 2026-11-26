import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function StatCard({ label, value, hint, trend, trendUp, }) {
    return (_jsxs("div", { className: "rounded-xl border border-border bg-white p-5 shadow-sm", children: [_jsx("p", { className: "text-sm font-medium text-muted", children: label }), _jsx("p", { className: "mt-2 text-2xl font-semibold tracking-tight text-ink", children: value }), _jsxs("div", { className: "mt-2 flex items-center gap-2 text-xs", children: [trend ? (_jsx("span", { className: `font-semibold ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`, children: trend })) : null, _jsx("span", { className: "text-muted", children: hint })] })] }));
}
export function PageHeader({ title, subtitle, action, meta, }) {
    return (_jsxs("div", { className: "mb-6 flex flex-wrap items-start justify-between gap-4", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-semibold tracking-tight text-ink", children: title }), _jsx("p", { className: "mt-1 text-sm text-muted", children: subtitle })] }), _jsxs("div", { className: "flex items-center gap-3", children: [meta, action] })] }));
}
export function Tabs({ tabs, active, onChange, }) {
    return (_jsx("div", { className: "flex gap-1 border-b border-border", children: tabs.map((tab) => {
            const isActive = tab === active;
            return (_jsxs("button", { type: "button", onClick: () => onChange(tab), className: `relative -mb-px px-4 py-2.5 text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-muted hover:text-ink'}`, children: [tab, isActive ? (_jsx("span", { className: "absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-600" })) : null] }, tab));
        }) }));
}
export function DataTable({ columns, rows, rowKey, }) {
    return (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full min-w-[720px] border-collapse text-left text-sm", children: [_jsx("thead", { children: _jsx("tr", { className: "border-b border-border bg-slate-50/80", children: columns.map((col) => (_jsx("th", { className: `px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted ${col.className ?? ''}`, children: col.header }, col.key))) }) }), _jsx("tbody", { children: rows.length === 0 ? (_jsx("tr", { children: _jsx("td", { colSpan: columns.length, className: "px-4 py-10 text-center text-sm text-muted", children: "Nothing matches these filters." }) })) : (rows.map((row) => (_jsx("tr", { className: "border-b border-border last:border-0 hover:bg-slate-50/60", children: columns.map((col) => (_jsx("td", { className: `px-4 py-3.5 text-ink ${col.className ?? ''}`, children: col.render(row) }, col.key))) }, rowKey(row))))) })] }) }));
}
export function PrimaryButton({ children, onClick, }) {
    return (_jsx("button", { type: "button", onClick: onClick, className: "inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700", children: children }));
}
export function SelectField({ label, options, value, onChange, }) {
    return (_jsxs("label", { className: "flex min-w-[140px] flex-col gap-1 text-xs font-medium text-muted", children: [label, _jsx("select", { value: value, onChange: (e) => onChange(e.target.value), className: "rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100", children: options.map((opt) => (_jsx("option", { value: opt, children: opt }, opt))) })] }));
}
export function SearchInput({ placeholder, value, onChange, }) {
    return (_jsx("input", { type: "search", value: value, onChange: (e) => onChange(e.target.value), placeholder: placeholder, className: "w-full min-w-[180px] rounded-lg border border-border bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100" }));
}
export function Pagination({ page, pages, from, to, total, onPage, }) {
    const buttons = Array.from({ length: pages }, (_, index) => index + 1);
    return (_jsxs("div", { className: "flex items-center justify-between border-t border-border px-4 py-3", children: [_jsx("p", { className: "text-sm text-muted", children: total === 0 ? 'Showing 0 results' : `Showing ${from}–${to} of ${total} results` }), _jsx("div", { className: "flex items-center gap-1", children: buttons.map((number) => (_jsx("button", { type: "button", onClick: () => onPage(number), className: `h-8 w-8 rounded-md text-sm font-medium ${number === page
                        ? 'bg-brand-600 text-white'
                        : 'text-muted hover:bg-slate-100 hover:text-ink'}`, children: number }, number))) })] }));
}
export function Panel({ children, className = '', }) {
    return (_jsx("div", { className: `rounded-xl border border-border bg-white shadow-sm ${className}`, children: children }));
}
