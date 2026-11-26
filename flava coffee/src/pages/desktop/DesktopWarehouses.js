import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus, Warehouse } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Field, Modal, fieldClass } from '../../components/Modal';
import { RowMenu } from '../../components/RowMenu';
import { StatusBadge } from '../../components/desktop/StatusBadge';
import { DataTable, PageHeader, Panel, PrimaryButton, SearchInput, SelectField, StatCard, Tabs, } from '../../components/desktop/ui';
import { useOps } from '../../store/OpsProvider';
const tabs = ['All Warehouses', 'Capacity', 'Operators'];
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
function fillPercent(available, bags) {
    if (bags <= 0)
        return 0;
    return Math.min(100, (available / bags) * 100);
}
export function DesktopWarehouses() {
    const { data, addWarehouse, updateWarehouse, deleteWarehouse } = useOps();
    const warehouseList = data.warehouses;
    const [activeTab, setActiveTab] = useState('All Warehouses');
    const [city, setCity] = useState('All Cities');
    const [query, setQuery] = useState('');
    const [creating, setCreating] = useState(false);
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState({
        name: '',
        city: 'Karachi',
        operator: '',
        manager: '',
    });
    const filtered = useMemo(() => {
        return warehouseList.filter((w) => {
            const matchCity = city === 'All Cities' || w.city === city;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                w.name.toLowerCase().includes(q) ||
                w.code.toLowerCase().includes(q) ||
                w.manager.toLowerCase().includes(q);
            return matchCity && matchQuery;
        });
    }, [warehouseList, city, query]);
    const cities = Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...warehouseList.map((w) => w.city)]));
    const saveWarehouse = () => {
        if (!draft.name.trim() || !draft.manager.trim())
            return;
        if (editing) {
            updateWarehouse(editing.code, {
                name: draft.name.trim(),
                city: draft.city,
                operator: draft.operator.trim() || 'Flava In-House',
                manager: draft.manager.trim(),
            });
        }
        else {
            addWarehouse({
                name: draft.name,
                city: draft.city,
                operator: draft.operator,
                manager: draft.manager,
                capacityMt: 0,
            });
        }
        setCreating(false);
        setEditing(null);
    };
    const stockFor = (code) => bagTotals(code, data.desktopInventory, warehouseList);
    const totalBags = warehouseList.reduce((sum, warehouse) => sum + stockFor(warehouse.code).bags, 0);
    const totalAvailable = warehouseList.reduce((sum, warehouse) => sum + stockFor(warehouse.code).available, 0);
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Warehouses", subtitle: "Capacity, operators, and stock hubs across Pakistan.", action: _jsxs(PrimaryButton, { onClick: () => {
                        setEditing(null);
                        setDraft({ name: '', city: 'Karachi', operator: '', manager: '' });
                        setCreating(true);
                    }, children: [_jsx(Plus, { className: "h-4 w-4" }), "Add Warehouse"] }) }), _jsxs("div", { className: "mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4", children: [_jsx(StatCard, { label: "Warehouses", value: String(warehouseList.length), hint: "active hubs" }), _jsx(StatCard, { label: "Bags in Stock", value: String(totalBags), hint: "across all sites" }), _jsx(StatCard, { label: "Available", value: String(totalAvailable), hint: `${Math.round(fillPercent(totalAvailable, totalBags))}% of bags in stock` }), _jsx(StatCard, { label: "Inventory Value", value: "PKR 95.9M", hint: "all warehouses" })] }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: setActiveTab }) }), activeTab === 'All Warehouses' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 border-b border-border px-4 py-4", children: [_jsx(SelectField, { label: "City", value: city, onChange: setCity, options: ['All Cities', 'Karachi', 'Lahore', 'Islamabad'] }), _jsxs("div", { className: "ml-auto w-full max-w-xs", children: [_jsx("p", { className: "mb-1 text-xs font-medium text-muted", children: "Search" }), _jsx(SearchInput, { placeholder: "Search warehouse or manager...", value: query, onChange: setQuery })] })] }), _jsx(DataTable, { rows: filtered, rowKey: (row) => row.code, columns: [
                                    {
                                        key: 'code',
                                        header: 'Code',
                                        render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.code })),
                                    },
                                    {
                                        key: 'name',
                                        header: 'Warehouse',
                                        render: (row) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600", children: _jsx(Warehouse, { className: "h-4 w-4" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: row.name }), _jsx("p", { className: "text-xs text-muted", children: row.operator })] })] })),
                                    },
                                    { key: 'city', header: 'City', render: (row) => row.city },
                                    {
                                        key: 'util',
                                        header: 'Utilization',
                                        render: (row) => {
                                            const stock = stockFor(row.code);
                                            return (_jsxs("div", { children: [_jsxs("p", { className: "font-medium", children: [stock.available, " / ", stock.bags] }), _jsx("div", { className: "mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-slate-100", children: _jsx("div", { className: "h-full rounded-full bg-brand-600", style: {
                                                            width: `${fillPercent(stock.available, stock.bags)}%`,
                                                        } }) })] }));
                                        },
                                    },
                                    { key: 'skus', header: 'SKUs', render: (row) => row.skus },
                                    { key: 'value', header: 'Value', render: (row) => row.value },
                                    { key: 'manager', header: 'Manager', render: (row) => row.manager },
                                    {
                                        key: 'status',
                                        header: 'Status',
                                        render: (row) => _jsx(StatusBadge, { status: row.status }),
                                    },
                                    {
                                        key: 'actions',
                                        header: '',
                                        className: 'w-16',
                                        render: (row) => (_jsx(RowMenu, { onEdit: () => {
                                                setCreating(false);
                                                setEditing(row);
                                                setDraft({
                                                    name: row.name,
                                                    city: row.city,
                                                    operator: row.operator,
                                                    manager: row.manager,
                                                });
                                            }, onDelete: () => {
                                                if (window.confirm(`Remove ${row.name}?`))
                                                    deleteWarehouse(row.code);
                                            } })),
                                    },
                                ] })] })) : (_jsx("div", { className: "grid gap-4 p-6 md:grid-cols-2", children: warehouseList.map((w) => (_jsxs("div", { className: "rounded-xl border border-border bg-surface/50 p-4", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: w.name }), _jsx("p", { className: "text-xs text-muted", children: activeTab === 'Operators' ? w.operator : `${w.city} · ${w.code}` })] }), _jsx(StatusBadge, { status: w.status })] }), _jsx("p", { className: "mt-3 text-sm text-muted", children: activeTab === 'Capacity'
                                        ? `${stockFor(w.code).available} / ${stockFor(w.code).bags} available`
                                        : `Manager: ${w.manager} · ${w.skus} SKUs · ${w.value}` })] }, w.code))) }))] }), _jsxs(Modal, { open: creating || editing !== null, title: editing ? `Edit ${editing.code}` : 'Add warehouse', onClose: () => {
                    setCreating(false);
                    setEditing(null);
                }, submitLabel: editing ? 'Save' : 'Add Warehouse', onSubmit: saveWarehouse, children: [_jsx(Field, { label: "Name", children: _jsx("input", { className: fieldClass, value: draft.name, onChange: (event) => setDraft({ ...draft, name: event.target.value }) }) }), _jsx(Field, { label: "City", children: _jsx("select", { className: fieldClass, value: draft.city, onChange: (event) => setDraft({ ...draft, city: event.target.value }), children: cities.map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Operator", children: _jsx("input", { className: fieldClass, value: draft.operator, onChange: (event) => setDraft({ ...draft, operator: event.target.value }), placeholder: "Flava In-House" }) }), _jsx(Field, { label: "Manager", children: _jsx("input", { className: fieldClass, value: draft.manager, onChange: (event) => setDraft({ ...draft, manager: event.target.value }) }) })] })] }));
}
