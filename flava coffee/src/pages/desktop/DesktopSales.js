import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Field, Modal, fieldClass } from '../../components/Modal';
import { RowMenu } from '../../components/RowMenu';
import { StatusBadge } from '../../components/desktop/StatusBadge';
import { DataTable, PageHeader, Pagination, Panel, PrimaryButton, SearchInput, SelectField, Tabs, } from '../../components/desktop/ui';
import { matchesDateRange, money, paginate, useOps, } from '../../store/OpsProvider';
const tabs = ['Orders', 'Create Order', 'Approvals', 'Dispatches'];
const statuses = [
    'Pending',
    'Approved',
    'Rejected',
    'In Process',
    'Picked',
    'Dispatched',
    'Delivered',
    'Invoiced',
];
const emptyDraft = {
    customer: '',
    city: 'Karachi',
    amount: '',
    note: '',
    status: 'Pending',
};
export function DesktopSales() {
    const { data, addOrder, updateOrder, deleteOrder, salesQuery, setSalesQuery, } = useOps();
    const [activeTab, setActiveTab] = useState('Orders');
    const [status, setStatus] = useState('All Status');
    const [city, setCity] = useState('All Cities');
    const [dateRange, setDateRange] = useState('Last 30 days');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [customer, setCustomer] = useState(data.customers[0]?.name ?? '');
    const [orderCity, setOrderCity] = useState('Karachi');
    const [bags, setBags] = useState('');
    const [amount, setAmount] = useState('');
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState(emptyDraft);
    const cities = useMemo(() => Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...data.warehouses.map((w) => w.city)])), [data.warehouses]);
    useEffect(() => {
        if (!salesQuery)
            return;
        setQuery(salesQuery);
        setActiveTab('Orders');
        setPage(1);
        setSalesQuery('');
    }, [salesQuery, setSalesQuery]);
    const filtered = useMemo(() => {
        return data.orders.filter((order) => {
            const matchStatus = status === 'All Status' || order.status === status;
            const matchCity = city === 'All Cities' || order.city === city;
            const matchDate = matchesDateRange(order.date, dateRange);
            const matchQuery = !query ||
                order.id.toLowerCase().includes(query.toLowerCase()) ||
                order.customer.toLowerCase().includes(query.toLowerCase());
            return matchStatus && matchCity && matchDate && matchQuery;
        });
    }, [data.orders, status, city, dateRange, query]);
    const paged = paginate(filtered, page);
    const submitOrder = () => {
        const value = Number(amount);
        if (!customer || !Number.isFinite(value) || value <= 0)
            return;
        addOrder({
            customer,
            city: orderCity,
            amount: money(value),
            note: bags,
        });
        setBags('');
        setAmount('');
        setActiveTab('Orders');
        setPage(1);
    };
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Sales & Order Management", subtitle: "Create, approve, and track B2B coffee orders.", action: _jsxs(PrimaryButton, { onClick: () => {
                        setActiveTab('Create Order');
                    }, children: [_jsx(Plus, { className: "h-4 w-4" }), "New Order"] }) }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: (tab) => {
                                setActiveTab(tab);
                                setPage(1);
                            } }) }), activeTab === 'Orders' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 border-b border-border px-4 py-4", children: [_jsx(SelectField, { label: "Status", value: status, onChange: (value) => {
                                            setStatus(value);
                                            setPage(1);
                                        }, options: ['All Status', ...statuses] }), _jsx(SelectField, { label: "City", value: city, onChange: (value) => {
                                            setCity(value);
                                            setPage(1);
                                        }, options: ['All Cities', ...cities] }), _jsx(SelectField, { label: "Date Range", value: dateRange, onChange: (value) => {
                                            setDateRange(value);
                                            setPage(1);
                                        }, options: ['Last 7 days', 'Last 30 days', 'This quarter'] }), _jsxs("div", { className: "ml-auto w-full max-w-xs", children: [_jsx("p", { className: "mb-1 text-xs font-medium text-muted", children: "Search" }), _jsx(SearchInput, { placeholder: "Search orders...", value: query, onChange: (value) => {
                                                    setQuery(value);
                                                    setPage(1);
                                                } })] })] }), _jsx(DataTable, { rows: paged.slice, rowKey: (row) => row.id, columns: [
                                    {
                                        key: 'id',
                                        header: 'Order #',
                                        render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                                    },
                                    { key: 'customer', header: 'Customer', render: (row) => row.customer },
                                    { key: 'city', header: 'City', render: (row) => row.city },
                                    {
                                        key: 'amount',
                                        header: 'Amount',
                                        render: (row) => _jsx("span", { className: "font-medium", children: row.amount }),
                                    },
                                    {
                                        key: 'status',
                                        header: 'Status',
                                        render: (row) => _jsx(StatusBadge, { status: row.status }),
                                    },
                                    {
                                        key: 'date',
                                        header: 'Order Date',
                                        render: (row) => _jsx("span", { className: "text-muted", children: row.date }),
                                    },
                                    {
                                        key: 'actions',
                                        header: 'Actions',
                                        className: 'w-16',
                                        render: (row) => (_jsx(RowMenu, { onEdit: () => {
                                                setEditing(row);
                                                setDraft({
                                                    customer: row.customer,
                                                    city: row.city,
                                                    amount: row.amount.replace(/[^\d]/g, ''),
                                                    note: row.note ?? '',
                                                    status: row.status,
                                                });
                                            }, onDelete: () => {
                                                if (window.confirm(`Remove ${row.id}?`))
                                                    deleteOrder(row.id);
                                            } })),
                                    },
                                ] }), _jsx(Pagination, { page: paged.page, pages: paged.pages, from: paged.from, to: paged.to, total: paged.total, onPage: setPage })] })) : activeTab === 'Create Order' ? (_jsxs("div", { className: "grid gap-4 p-6 lg:grid-cols-2", children: [_jsx(Field, { label: "Customer", children: _jsx("select", { className: fieldClass, value: customer, onChange: (event) => setCustomer(event.target.value), children: data.customers.map((item) => (_jsx("option", { children: item.name }, item.id))) }) }), _jsx(Field, { label: "Deliver to city", children: _jsx("select", { className: fieldClass, value: orderCity, onChange: (event) => setOrderCity(event.target.value), children: cities.map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Amount (PKR)", children: _jsx("input", { className: fieldClass, inputMode: "numeric", value: amount, onChange: (event) => setAmount(event.target.value), placeholder: "485000" }) }), _jsxs("label", { className: "text-xs font-medium text-muted lg:col-span-2", children: ["Products / bags", _jsx("textarea", { rows: 4, value: bags, onChange: (event) => setBags(event.target.value), placeholder: "e.g. Ethiopia Yirgacheffe \u2014 20 bags", className: "mt-1.5 w-full rounded-lg border border-border px-3 py-2 text-sm" })] }), _jsx("div", { className: "lg:col-span-2", children: _jsx(PrimaryButton, { onClick: submitOrder, children: "Submit Order for Approval" }) })] })) : (_jsx(DataTable, { rows: data.orders.filter((order) => activeTab === 'Approvals'
                            ? order.status === 'Pending' || order.status === 'Approved'
                            : order.status === 'Dispatched' ||
                                order.status === 'Picked' ||
                                order.status === 'Delivered'), rowKey: (row) => row.id, columns: [
                            {
                                key: 'id',
                                header: 'Order #',
                                render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                            },
                            { key: 'customer', header: 'Customer', render: (row) => row.customer },
                            { key: 'city', header: 'City', render: (row) => row.city },
                            { key: 'amount', header: 'Amount', render: (row) => row.amount },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => _jsx(StatusBadge, { status: row.status }),
                            },
                            { key: 'date', header: 'Date', render: (row) => row.date },
                        ] }))] }), _jsxs(Modal, { open: editing !== null, title: editing ? `Edit ${editing.id}` : 'Edit order', onClose: () => setEditing(null), submitLabel: "Save", onSubmit: () => {
                    if (!editing)
                        return;
                    const value = Number(draft.amount);
                    if (!draft.customer || !Number.isFinite(value) || value <= 0)
                        return;
                    updateOrder(editing.id, {
                        customer: draft.customer,
                        city: draft.city,
                        amount: money(value),
                        note: draft.note,
                        status: draft.status,
                    });
                    setEditing(null);
                }, children: [_jsx(Field, { label: "Customer", children: _jsx("input", { className: fieldClass, value: draft.customer, onChange: (event) => setDraft({ ...draft, customer: event.target.value }) }) }), _jsx(Field, { label: "City", children: _jsx("select", { className: fieldClass, value: draft.city, onChange: (event) => setDraft({ ...draft, city: event.target.value }), children: cities.map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Amount (PKR)", children: _jsx("input", { className: fieldClass, value: draft.amount, onChange: (event) => setDraft({ ...draft, amount: event.target.value }) }) }), _jsx(Field, { label: "Status", children: _jsx("select", { className: fieldClass, value: draft.status, onChange: (event) => setDraft({ ...draft, status: event.target.value }), children: statuses.map((item) => (_jsx("option", { children: item }, item))) }) })] })] }));
}
