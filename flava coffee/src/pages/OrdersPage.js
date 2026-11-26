import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Field, fieldClass } from '../components/Modal';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, Chip, PrimaryButton, SearchBar, SegmentTabs, StatusPill, statusTone, } from '../components/mobile/ui';
import { productCatalog } from '../data/mockData';
import { money, useOps } from '../store/OpsProvider';
const chips = ['All', 'Pending', 'Approved', 'In Process'];
export function OrdersPage() {
    const { data, addOrder } = useOps();
    const mobileOrders = data.orders;
    const customerList = data.customers;
    const [tab, setTab] = useState('Orders');
    const [chip, setChip] = useState('All');
    const [city, setCity] = useState('All');
    const [query, setQuery] = useState('');
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [customer, setCustomer] = useState(data.customers[0]?.name ?? '');
    const [orderCity, setOrderCity] = useState('Karachi');
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const filteredOrders = useMemo(() => {
        return mobileOrders.filter((order) => {
            const matchChip = chip === 'All' || order.status === chip;
            const matchCity = city === 'All' || order.city === city;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                order.id.toLowerCase().includes(q) ||
                order.customer.toLowerCase().includes(q);
            return matchChip && matchCity && matchQuery;
        });
    }, [mobileOrders, chip, city, query]);
    const filteredCustomers = useMemo(() => {
        const q = query.toLowerCase();
        return customerList.filter((c) => {
            const matchCity = city === 'All' || c.city === city;
            return (matchCity &&
                (!q ||
                    c.name.toLowerCase().includes(q) ||
                    c.city.toLowerCase().includes(q) ||
                    c.id.toLowerCase().includes(q)));
        });
    }, [customerList, city, query]);
    const filteredProducts = useMemo(() => {
        const q = query.toLowerCase();
        return productCatalog.filter((p) => !q ||
            p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q));
    }, [query]);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Sales & Orders", subtitle: "Manage B2B coffee orders" }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx(SegmentTabs, { tabs: ['Orders', 'Customers', 'Products'], active: tab, onChange: (next) => {
                            setTab(next);
                            setQuery('');
                        } }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "flex-1", children: _jsx(SearchBar, { value: query, onChange: setQuery, placeholder: tab === 'Orders'
                                        ? 'Search orders...'
                                        : tab === 'Customers'
                                            ? 'Search customers...'
                                            : 'Search products...' }) }), _jsx("button", { type: "button", onClick: () => setFiltersOpen((open) => !open), className: `rounded-xl border p-2.5 ${filtersOpen || city !== 'All'
                                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                                    : 'border-border bg-white text-muted'}`, "aria-label": "Filter", "aria-pressed": filtersOpen, children: _jsx(SlidersHorizontal, { className: "h-4 w-4" }) })] }), filtersOpen ? (_jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4", children: ['All', 'Karachi', 'Lahore', 'Islamabad'].map((item) => (_jsx(Chip, { label: item === 'All' ? 'All cities' : item, active: city === item, onClick: () => setCity(item) }, item))) })) : null, tab === 'Orders' ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1", children: chips.map((c) => (_jsx(Chip, { label: c, active: chip === c, onClick: () => setChip(c) }, c))) }), _jsx("div", { className: "space-y-2.5", children: filteredOrders.map((order) => (_jsx(Link, { to: `/orders/${order.id}`, children: _jsxs(Card, { className: "mb-2.5 p-3.5 active:bg-slate-50", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold text-ink", children: order.id }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [order.customer, " \u00B7 ", order.city] })] }), _jsx(StatusPill, { label: order.status, tone: statusTone(order.status) })] }), _jsxs("div", { className: "mt-3 flex items-center justify-between text-xs", children: [_jsx("span", { className: "font-bold text-ink", children: order.amount }), _jsx("span", { className: "text-muted", children: order.date })] })] }) }, order.id))) }), creating ? (_jsxs(Card, { className: "space-y-3 p-4", children: [_jsx(Field, { label: "Customer", children: _jsx("select", { className: fieldClass, value: customer, onChange: (event) => setCustomer(event.target.value), children: customerList.map((item) => (_jsx("option", { children: item.name }, item.id))) }) }), _jsx(Field, { label: "City", children: _jsx("select", { className: fieldClass, value: orderCity, onChange: (event) => setOrderCity(event.target.value), children: ['Karachi', 'Lahore', 'Islamabad'].map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Amount (PKR)", children: _jsx("input", { className: fieldClass, inputMode: "numeric", value: amount, onChange: (event) => setAmount(event.target.value), placeholder: "240000" }) }), _jsx(Field, { label: "Products / bags", children: _jsx("textarea", { className: fieldClass, rows: 3, value: note, onChange: (event) => setNote(event.target.value), placeholder: "Ethiopia Yirgacheffe \u2014 20 bags" }) }), _jsx(PrimaryButton, { onClick: () => {
                                            const value = Number(amount);
                                            if (!customer || !Number.isFinite(value) || value <= 0)
                                                return;
                                            addOrder({ customer, city: orderCity, amount: money(value), note });
                                            setAmount('');
                                            setNote('');
                                            setCreating(false);
                                            setChip('Pending');
                                        }, children: "Submit Order" })] })) : (_jsxs(PrimaryButton, { className: "mt-2", onClick: () => setCreating(true), children: [_jsx(Plus, { className: "h-4 w-4" }), "New Order"] }))] })) : null, tab === 'Customers' ? (_jsx("div", { className: "space-y-2.5", children: filteredCustomers.map((c) => (_jsxs(Card, { className: "p-3.5", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: c.name }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [c.segment, " \u00B7 ", c.city] })] }), _jsx(StatusPill, { label: c.status, tone: statusTone(c.status) })] }), _jsxs("div", { className: "mt-3 flex justify-between text-xs", children: [_jsxs("span", { className: "text-muted", children: [c.ordersYtd, " orders YTD"] }), _jsxs("span", { className: "font-semibold", children: [c.outstanding, " due"] })] })] }, c.id))) })) : null, tab === 'Products' ? (_jsx("div", { className: "space-y-2.5", children: filteredProducts.map((p) => (_jsxs(Card, { className: "flex items-center gap-3 p-3", children: [_jsx("img", { src: p.image, alt: p.name, className: "h-12 w-12 rounded-xl object-cover" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("p", { className: "truncate text-sm font-semibold", children: p.name }), _jsx(StatusPill, { label: p.status, tone: statusTone(p.status) })] }), _jsxs("p", { className: "mt-0.5 text-[11px] text-muted", children: [p.category, " \u00B7 ", p.priceKg] })] })] }, p.sku))) })) : null] })] }));
}
