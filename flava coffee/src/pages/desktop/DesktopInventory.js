import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '../../components/desktop/StatusBadge';
import { DataTable, PageHeader, Pagination, Panel, PrimaryButton, SearchInput, SelectField, Tabs, } from '../../components/desktop/ui';
import { useOps, paginate } from '../../store/OpsProvider';
const tabs = ['Inventory', 'Stock Transfer', 'Inbound Log', 'Outbound Log'];
function warehouseForLocation(location, warehouses) {
    const code = location.match(/\(([^)]+)\)/)?.[1];
    if (code) {
        return (warehouses.find((warehouse) => warehouse.code === `${code}-01`) ??
            warehouses.find((warehouse) => warehouse.code.startsWith(`${code}-`)));
    }
    return warehouses.find((warehouse) => location.toLowerCase().includes(warehouse.city.toLowerCase()));
}
export function DesktopInventory() {
    const { data, transferStock } = useOps();
    const desktopInventory = data.desktopInventory;
    const [activeTab, setActiveTab] = useState('Inventory');
    const [warehouse, setWarehouse] = useState('All Warehouses');
    const [category, setCategory] = useState('All Categories');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [fromWarehouse, setFromWarehouse] = useState('Karachi (KHI)');
    const [toWarehouse, setToWarehouse] = useState('Lahore (LHE)');
    const [product, setProduct] = useState(desktopInventory[0]?.product ?? '');
    const [bags, setBags] = useState('20');
    const [transferError, setTransferError] = useState('');
    const filtered = useMemo(() => {
        return desktopInventory.filter((item) => {
            const matchWarehouse = warehouse === 'All Warehouses' || item.location === warehouse;
            const matchCategory = category === 'All Categories' || item.category === category;
            const matchQuery = !query ||
                item.product.toLowerCase().includes(query.toLowerCase()) ||
                item.sku.toLowerCase().includes(query.toLowerCase());
            return matchWarehouse && matchCategory && matchQuery;
        });
    }, [desktopInventory, warehouse, category, query]);
    const paged = paginate(filtered, page);
    const locations = Array.from(new Set(desktopInventory.map((item) => item.location)));
    const products = Array.from(new Set(desktopInventory.map((item) => item.product)));
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Warehouse & Inventory", subtitle: "Monitor stock levels, transfers, and warehouse movements.", action: _jsxs(PrimaryButton, { onClick: () => setActiveTab('Stock Transfer'), children: [_jsx(Plus, { className: "h-4 w-4" }), "Stock Transfer"] }) }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: setActiveTab }) }), activeTab === 'Inventory' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 border-b border-border px-4 py-4", children: [_jsx(SelectField, { label: "Warehouse", value: warehouse, onChange: setWarehouse, options: ['All Warehouses', ...locations] }), _jsx(SelectField, { label: "Category", value: category, onChange: setCategory, options: ['All Categories', 'Single Origin', 'Blend', 'Blend Base'] }), _jsxs("div", { className: "ml-auto w-full max-w-xs", children: [_jsx("p", { className: "mb-1 text-xs font-medium text-muted", children: "Search" }), _jsx(SearchInput, { placeholder: "Search products or SKU...", value: query, onChange: setQuery })] })] }), _jsx(DataTable, { rows: paged.slice, rowKey: (row) => `${row.sku}-${row.location}`, columns: [
                                    {
                                        key: 'product',
                                        header: 'Product',
                                        render: (row) => _jsx("span", { className: "font-semibold", children: row.product }),
                                    },
                                    {
                                        key: 'sku',
                                        header: 'SKU',
                                        render: (row) => (_jsx("span", { className: "font-mono text-xs text-muted", children: row.sku })),
                                    },
                                    { key: 'category', header: 'Category', render: (row) => row.category },
                                    { key: 'bags', header: 'Bags in Stock', render: (row) => row.bags },
                                    { key: 'reserved', header: 'Reserved', render: (row) => row.reserved },
                                    {
                                        key: 'available',
                                        header: 'Available',
                                        render: (row) => _jsx("span", { className: "font-semibold", children: row.available }),
                                    },
                                    {
                                        key: 'status',
                                        header: 'Status',
                                        render: (row) => _jsx(StatusBadge, { status: row.status }),
                                    },
                                    {
                                        key: 'warehouse',
                                        header: 'Warehouse',
                                        render: (row) => {
                                            const warehouse = warehouseForLocation(row.location, data.warehouses);
                                            return (_jsxs("div", { children: [_jsx("p", { className: "font-medium", children: warehouse?.name ?? row.location }), warehouse ? (_jsx("p", { className: "text-xs text-muted", children: warehouse.code })) : null] }));
                                        },
                                    },
                                    {
                                        key: 'location',
                                        header: 'Location',
                                        render: (row) => _jsx("span", { className: "text-muted", children: row.location }),
                                    },
                                ] }), _jsx(Pagination, { page: paged.page, pages: paged.pages, from: paged.from, to: paged.to, total: paged.total, onPage: setPage })] })) : activeTab === 'Stock Transfer' ? (_jsxs("div", { className: "grid gap-4 p-6 lg:grid-cols-2", children: [_jsx(SelectField, { label: "From warehouse", value: fromWarehouse, onChange: setFromWarehouse, options: locations }), _jsx(SelectField, { label: "To warehouse", value: toWarehouse, onChange: setToWarehouse, options: locations }), _jsx(SelectField, { label: "Product", value: product, onChange: setProduct, options: products }), _jsxs("label", { className: "flex flex-col gap-1 text-xs font-medium text-muted", children: ["Bags to transfer", _jsx("input", { type: "number", min: 1, value: bags, onChange: (event) => setBags(event.target.value), className: "rounded-lg border border-border px-3 py-2 text-sm" })] }), transferError ? (_jsx("p", { className: "text-sm text-rose-600 lg:col-span-2", children: transferError })) : null, _jsx("div", { className: "lg:col-span-2", children: _jsx(PrimaryButton, { onClick: () => {
                                        const error = transferStock({
                                            from: fromWarehouse,
                                            to: toWarehouse,
                                            product,
                                            bags: Number(bags),
                                        });
                                        setTransferError(error ?? '');
                                        if (!error) {
                                            setWarehouse('All Warehouses');
                                            setCategory('All Categories');
                                            setQuery('');
                                            setPage(1);
                                            setActiveTab('Inventory');
                                        }
                                    }, children: "Create Stock Transfer" }) })] })) : (_jsx(DataTable, { rows: data.stockLogs.filter((log) => log.direction === (activeTab === 'Inbound Log' ? 'Inbound' : 'Outbound')), rowKey: (row) => row.logId, columns: [
                            {
                                key: 'logId',
                                header: 'Log #',
                                render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.logId })),
                            },
                            { key: 'product', header: 'Product', render: (row) => row.product },
                            { key: 'qty', header: 'Bags', render: (row) => row.qty },
                            {
                                key: 'location',
                                header: 'Warehouse',
                                render: (row) => {
                                    const warehouse = warehouseForLocation(row.location, data.warehouses);
                                    return warehouse ? `${warehouse.name} (${warehouse.code})` : row.location;
                                },
                            },
                            { key: 'party', header: 'Reference', render: (row) => row.party },
                        ] }))] })] }));
}
