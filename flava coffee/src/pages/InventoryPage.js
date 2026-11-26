import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, Chip, SearchBar, StatusPill, statusTone, } from '../components/mobile/ui';
import { useOps } from '../store/OpsProvider';
export function InventoryPage() {
    const { data } = useOps();
    const warehouses = data.hubs;
    const inventoryItems = data.mobileInventory;
    const [warehouseId, setWarehouseId] = useState(warehouses[0]?.id ?? 'karachi');
    const [stockChip, setStockChip] = useState('All');
    const [query, setQuery] = useState('');
    const warehouse = warehouses.find((w) => w.id === warehouseId) ?? warehouses[0];
    const filtered = useMemo(() => {
        return inventoryItems.filter((item) => {
            const matchWh = item.warehouse === warehouseId;
            const matchChip = stockChip === 'All' || item.status === stockChip;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                item.name.toLowerCase().includes(q) ||
                item.sku.toLowerCase().includes(q);
            return matchWh && matchChip && matchQuery;
        });
    }, [inventoryItems, warehouseId, stockChip, query]);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Inventory", subtitle: "Live warehouse stock" }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx("div", { className: "flex gap-1 rounded-xl bg-surface p-1", children: warehouses.map((w) => (_jsx("button", { type: "button", onClick: () => setWarehouseId(w.id), className: `flex-1 rounded-lg px-2 py-2 text-xs font-semibold ${warehouseId === w.id
                                ? 'bg-white text-ink shadow-sm'
                                : 'text-muted'}`, children: w.name }, w.id))) }), _jsxs(Card, { className: "p-4", children: [_jsxs("p", { className: "text-sm font-bold", children: [warehouse.name, " Warehouse"] }), _jsxs("p", { className: "mt-0.5 text-[11px] text-muted", children: ["Operated by ", warehouse.operator] }), _jsxs("div", { className: "mt-3 grid grid-cols-3 gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-[10px] text-muted", children: "Total Stock" }), _jsx("p", { className: "mt-0.5 text-sm font-bold", children: warehouse.totalStock })] }), _jsxs("div", { children: [_jsx("p", { className: "text-[10px] text-muted", children: "Total SKUs" }), _jsx("p", { className: "mt-0.5 text-sm font-bold", children: warehouse.skus })] }), _jsxs("div", { children: [_jsx("p", { className: "text-[10px] text-muted", children: "Inventory Value" }), _jsx("p", { className: "mt-0.5 text-sm font-bold", children: warehouse.value })] })] })] }), _jsx(SearchBar, { value: query, onChange: setQuery, placeholder: "Search products or SKU..." }), _jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1", children: ['All', 'In Stock', 'Low Stock'].map((c) => (_jsx(Chip, { label: c, active: stockChip === c, onClick: () => setStockChip(c) }, c))) }), _jsxs("div", { className: "space-y-2.5", children: [filtered.map((item) => (_jsxs(Card, { className: "flex items-center gap-3 p-3", children: [_jsx("img", { src: item.image, alt: item.name, className: "h-12 w-12 rounded-xl object-cover" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("p", { className: "truncate text-sm font-semibold", children: item.name }), _jsx(StatusPill, { label: item.status, tone: statusTone(item.status) })] }), _jsxs("p", { className: "mt-0.5 text-[11px] text-muted", children: [item.bags, " bags \u00B7 ", item.price] })] })] }, item.sku))), filtered.length === 0 ? (_jsx(Card, { className: "px-4 py-10 text-center text-xs text-muted", children: "No products in this warehouse filter." })) : null] })] })] }));
}
