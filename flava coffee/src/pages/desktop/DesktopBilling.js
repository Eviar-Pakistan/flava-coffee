import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Field, Modal, fieldClass } from '../../components/Modal';
import { RowMenu } from '../../components/RowMenu';
import { StatusBadge } from '../../components/desktop/StatusBadge';
import { DataTable, PageHeader, Pagination, Panel, PrimaryButton, SearchInput, SelectField, Tabs, } from '../../components/desktop/ui';
import { money, paginate, useOps } from '../../store/OpsProvider';
const tabs = ['Invoices', 'Receipts', 'Delivery Notes', 'Payments', 'Customer Ledger'];
const invoiceStatuses = ['Paid', 'Partially Paid', 'Unpaid', 'Overdue'];
export function DesktopBilling() {
    const { data, addInvoice, updateInvoice, deleteInvoice } = useOps();
    const desktopInvoices = data.invoices;
    const receiptList = data.receipts;
    const paymentList = data.payments;
    const [activeTab, setActiveTab] = useState('Invoices');
    const [customer, setCustomer] = useState('All Customers');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [creating, setCreating] = useState(false);
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState({
        customer: data.customers[0]?.name ?? '',
        city: 'Karachi',
        amount: '',
        orderId: '',
        status: 'Unpaid',
    });
    const filtered = useMemo(() => {
        return desktopInvoices.filter((invoice) => {
            const matchCustomer = customer === 'All Customers' || invoice.customer === customer;
            const matchQuery = !query ||
                invoice.id.toLowerCase().includes(query.toLowerCase()) ||
                invoice.orderId.toLowerCase().includes(query.toLowerCase()) ||
                invoice.customer.toLowerCase().includes(query.toLowerCase());
            return matchCustomer && matchQuery;
        });
    }, [desktopInvoices, customer, query]);
    const paged = paginate(filtered, page);
    const cities = Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...data.customers.map((item) => item.city)]));
    const saveInvoice = () => {
        const value = Number(draft.amount);
        if (!draft.customer || !Number.isFinite(value) || value <= 0)
            return;
        if (editing) {
            updateInvoice(editing.id, {
                customer: draft.customer,
                city: draft.city,
                amount: money(value),
                orderId: draft.orderId.trim() || '—',
                status: draft.status,
            });
            setEditing(null);
            return;
        }
        addInvoice({
            customer: draft.customer,
            city: draft.city,
            amount: money(value),
            orderId: draft.orderId,
            status: draft.status,
        });
        setCreating(false);
        setDraft({ ...draft, amount: '', orderId: '' });
        setPage(1);
    };
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Billing & Documentation", subtitle: "Invoices, receipts, delivery notes, and customer ledgers.", action: _jsxs(PrimaryButton, { onClick: () => {
                        setEditing(null);
                        setCreating(true);
                    }, children: [_jsx(Plus, { className: "h-4 w-4" }), "Create Invoice"] }) }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: setActiveTab }) }), activeTab === 'Invoices' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 border-b border-border px-4 py-4", children: [_jsx(SelectField, { label: "Customer", value: customer, onChange: setCustomer, options: [
                                            'All Customers',
                                            ...Array.from(new Set(data.customers.map((item) => item.name))),
                                        ] }), _jsx(SelectField, { label: "Date Range", value: "Last 30 days", onChange: () => undefined, options: ['Last 7 days', 'Last 30 days', 'This quarter'] }), _jsxs("div", { className: "ml-auto w-full max-w-xs", children: [_jsx("p", { className: "mb-1 text-xs font-medium text-muted", children: "Search" }), _jsx(SearchInput, { placeholder: "Search invoices...", value: query, onChange: setQuery })] })] }), _jsx(DataTable, { rows: paged.slice, rowKey: (row) => row.id, columns: [
                                    {
                                        key: 'id',
                                        header: 'Invoice #',
                                        render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                                    },
                                    { key: 'orderId', header: 'Order #', render: (row) => row.orderId },
                                    { key: 'customer', header: 'Customer', render: (row) => row.customer },
                                    { key: 'city', header: 'City', render: (row) => row.city },
                                    {
                                        key: 'date',
                                        header: 'Invoice Date',
                                        render: (row) => _jsx("span", { className: "text-muted", children: row.date }),
                                    },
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
                                        key: 'actions',
                                        header: 'Actions',
                                        className: 'w-16',
                                        render: (row) => (_jsx(RowMenu, { onEdit: () => {
                                                setCreating(false);
                                                setEditing(row);
                                                setDraft({
                                                    customer: row.customer,
                                                    city: row.city,
                                                    amount: row.amount.replace(/[^\d]/g, ''),
                                                    orderId: row.orderId,
                                                    status: row.status,
                                                });
                                            }, onDelete: () => {
                                                if (window.confirm(`Remove ${row.id}?`))
                                                    deleteInvoice(row.id);
                                            } })),
                                    },
                                ] }), _jsx(Pagination, { page: paged.page, pages: paged.pages, from: paged.from, to: paged.to, total: paged.total, onPage: setPage })] })) : activeTab === 'Receipts' ? (_jsx(DataTable, { rows: receiptList, rowKey: (row) => row.id, columns: [
                            {
                                key: 'id',
                                header: 'Receipt #',
                                render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                            },
                            { key: 'invoiceId', header: 'Invoice', render: (row) => row.invoiceId },
                            { key: 'customer', header: 'Customer', render: (row) => row.customer },
                            { key: 'amount', header: 'Amount', render: (row) => row.amount },
                            { key: 'method', header: 'Method', render: (row) => row.method },
                            { key: 'date', header: 'Date', render: (row) => row.date },
                        ] })) : activeTab === 'Payments' ? (_jsx(DataTable, { rows: paymentList, rowKey: (row) => row.id, columns: [
                            {
                                key: 'id',
                                header: 'Payment #',
                                render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                            },
                            { key: 'customer', header: 'Customer', render: (row) => row.customer },
                            { key: 'toward', header: 'Applied To', render: (row) => row.toward },
                            { key: 'amount', header: 'Amount', render: (row) => row.amount },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => _jsx(StatusBadge, { status: row.status }),
                            },
                            { key: 'date', header: 'Date', render: (row) => row.date },
                        ] })) : activeTab === 'Delivery Notes' ? (_jsx(DataTable, { rows: desktopInvoices.map((inv, i) => ({
                            id: `DN-${820 + i}`,
                            orderId: inv.orderId,
                            customer: inv.customer,
                            city: inv.city,
                            date: inv.date,
                            status: i % 2 === 0 ? 'Delivered' : 'Dispatched',
                        })), rowKey: (row) => row.id, columns: [
                            {
                                key: 'id',
                                header: 'Note #',
                                render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                            },
                            { key: 'orderId', header: 'Order #', render: (row) => row.orderId },
                            { key: 'customer', header: 'Customer', render: (row) => row.customer },
                            { key: 'city', header: 'City', render: (row) => row.city },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => _jsx(StatusBadge, { status: row.status }),
                            },
                            { key: 'date', header: 'Date', render: (row) => row.date },
                        ] })) : (_jsx(DataTable, { rows: desktopInvoices.map((inv) => ({
                            customer: inv.customer,
                            city: inv.city,
                            invoiced: inv.amount,
                            status: inv.status,
                            balance: inv.status === 'Paid'
                                ? 'PKR 0'
                                : inv.status === 'Partially Paid'
                                    ? 'PKR 195,000'
                                    : inv.amount,
                        })), rowKey: (row) => row.customer + row.invoiced, columns: [
                            {
                                key: 'customer',
                                header: 'Customer',
                                render: (row) => _jsx("span", { className: "font-semibold", children: row.customer }),
                            },
                            { key: 'city', header: 'City', render: (row) => row.city },
                            { key: 'invoiced', header: 'Invoiced', render: (row) => row.invoiced },
                            { key: 'balance', header: 'Balance', render: (row) => row.balance },
                            {
                                key: 'status',
                                header: 'Status',
                                render: (row) => _jsx(StatusBadge, { status: row.status }),
                            },
                        ] }))] }), _jsxs(Modal, { open: creating || editing !== null, title: editing ? `Edit ${editing.id}` : 'Create invoice', onClose: () => {
                    setCreating(false);
                    setEditing(null);
                }, submitLabel: editing ? 'Save' : 'Create Invoice', onSubmit: saveInvoice, children: [_jsx(Field, { label: "Customer", children: _jsx("select", { className: fieldClass, value: draft.customer, onChange: (event) => setDraft({ ...draft, customer: event.target.value }), children: data.customers.map((item) => (_jsx("option", { children: item.name }, item.id))) }) }), _jsx(Field, { label: "City", children: _jsx("select", { className: fieldClass, value: draft.city, onChange: (event) => setDraft({ ...draft, city: event.target.value }), children: cities.map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Order #", children: _jsx("input", { className: fieldClass, value: draft.orderId, onChange: (event) => setDraft({ ...draft, orderId: event.target.value }), placeholder: "ORD-2841" }) }), _jsx(Field, { label: "Amount (PKR)", children: _jsx("input", { className: fieldClass, value: draft.amount, onChange: (event) => setDraft({ ...draft, amount: event.target.value }) }) }), _jsx(Field, { label: "Status", children: _jsx("select", { className: fieldClass, value: draft.status, onChange: (event) => setDraft({ ...draft, status: event.target.value }), children: invoiceStatuses.map((item) => (_jsx("option", { children: item }, item))) }) })] })] }));
}
