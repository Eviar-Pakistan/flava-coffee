import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, Chip, SearchBar, StatusPill, statusTone, } from '../components/mobile/ui';
import { useOps } from '../store/OpsProvider';
function warehouseCodeForLocation(location, warehouses) {
    const code = location.match(/\(([^)]+)\)/)?.[1];
    if (code) {
        return (warehouses.find((warehouse) => warehouse.code === `${code}-01`)?.code ??
            warehouses.find((warehouse) => warehouse.code.startsWith(`${code}-`))?.code);
    }
    return warehouses.find((warehouse) => location.toLowerCase().includes(warehouse.city.toLowerCase()))?.code;
}
function bagTotals(code, inventory, warehouses) {
    return inventory.reduce((totals, item) => {
        if (warehouseCodeForLocation(item.location, warehouses) !== code)
            return totals;
        return { bags: totals.bags + item.bags, available: totals.available + item.available };
    }, { bags: 0, available: 0 });
}
export function WarehousesPage() {
    const { data } = useOps();
    const warehouseList = data.warehouses;
    const [city, setCity] = useState('All');
    const [query, setQuery] = useState('');
    const filtered = useMemo(() => {
        return warehouseList.filter((w) => {
            const matchCity = city === 'All' || w.city === city;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                w.name.toLowerCase().includes(q) ||
                w.code.toLowerCase().includes(q);
            return matchCity && matchQuery;
        });
    }, [warehouseList, city, query]);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Warehouses", subtitle: "Hubs & capacity", showBack: true }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx(SearchBar, { value: query, onChange: setQuery, placeholder: "Search warehouses..." }), _jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1", children: ['All', 'Karachi', 'Lahore', 'Islamabad'].map((c) => (_jsx(Chip, { label: c, active: city === c, onClick: () => setCity(c) }, c))) }), _jsx("div", { className: "space-y-2.5", children: filtered.map((w) => {
                            const stock = bagTotals(w.code, data.desktopInventory, warehouseList);
                            const pct = stock.bags <= 0 ? 0 : Math.round((stock.available / stock.bags) * 100);
                            return (_jsxs(Card, { className: "p-3.5", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: w.name }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [w.code, " \u00B7 ", w.operator] })] }), _jsx(StatusPill, { label: w.status, tone: statusTone(w.status) })] }), _jsxs("div", { className: "mt-3", children: [_jsxs("div", { className: "mb-1 flex justify-between text-[11px] text-muted", children: [_jsxs("span", { children: [stock.available, " / ", stock.bags] })], _jsxs("span", { children: [pct, "%"] })] }), _jsx("div", { className: "h-1.5 overflow-hidden rounded-full bg-slate-100", children: _jsx("div", { className: "h-full rounded-full bg-brand-600", style: { width: `${pct}%` } }) })] }), _jsxs("p", { className: "mt-2 text-xs text-muted", children: [w.skus, " SKUs \u00B7 ", w.value, " \u00B7 ", w.manager] })] }, w.code));
                        }) })] })] }));
}
