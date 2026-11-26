import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Building2, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Field, Modal, fieldClass } from '../../components/Modal';
import { RowMenu } from '../../components/RowMenu';
import { StatusBadge } from '../../components/desktop/StatusBadge';
import { DataTable, PageHeader, Pagination, Panel, PrimaryButton, SearchInput, SelectField, StatCard, Tabs, } from '../../components/desktop/ui';
import { paginate, useOps } from '../../store/OpsProvider';
const tabs = ['Customers', 'Credit Terms', 'Contacts'];
export function DesktopCustomers() {
    const { data, addCustomer, updateCustomer, deleteCustomer } = useOps();
    const customerList = data.customers;
    const [activeTab, setActiveTab] = useState('Customers');
    const [city, setCity] = useState('All Cities');
    const [status, setStatus] = useState('All Status');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [editing, setEditing] = useState(null);
    const [creating, setCreating] = useState(false);
    const [draft, setDraft] = useState({
        name: '',
        city: 'Karachi',
        segment: 'Café Chain',
        contact: '',
        phone: '',
        status: 'Active',
    });
    const filtered = useMemo(() => {
        return customerList.filter((c) => {
            const matchCity = city === 'All Cities' || c.city === city;
            const matchStatus = status === 'All Status' || c.status === status;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                c.name.toLowerCase().includes(q) ||
                c.id.toLowerCase().includes(q) ||
                c.contact.toLowerCase().includes(q);
            return matchCity && matchStatus && matchQuery;
        });
    }, [customerList, city, status, query]);
    const paged = paginate(filtered, page);
    const cities = Array.from(new Set(['Karachi', 'Lahore', 'Islamabad', ...customerList.map((c) => c.city)]));
    const openCreate = () => {
        setEditing(null);
        setDraft({
            name: '',
            city: 'Karachi',
            segment: 'Café Chain',
            contact: '',
            phone: '',
            status: 'Active',
        });
        setCreating(true);
    };
    const saveCustomer = () => {
        if (!draft.name.trim() || !draft.contact.trim())
            return;
        if (editing) {
            updateCustomer(editing.id, {
                name: draft.name.trim(),
                city: draft.city,
                segment: draft.segment.trim() || 'Café Chain',
                contact: draft.contact.trim(),
                phone: draft.phone.trim(),
                status: draft.status,
            });
        }
        else {
            addCustomer(draft);
            setPage(1);
        }
        setCreating(false);
        setEditing(null);
    };
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Customers", subtitle: "B2B accounts, credit exposure, and buying contacts.", action: _jsxs(PrimaryButton, { onClick: openCreate, children: [_jsx(Plus, { className: "h-4 w-4" }), "Add Customer"] }) }), _jsxs("div", { className: "mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4", children: [_jsx(StatCard, { label: "Active Accounts", value: String(customerList.filter((c) => c.status === 'Active').length), hint: `of ${customerList.length} total` }), _jsx(StatCard, { label: "Credit Book", value: "PKR 24.5M", hint: "approved limits" }), _jsx(StatCard, { label: "Outstanding", value: "PKR 2.35M", hint: "open receivables" }), _jsx(StatCard, { label: "Orders YTD", value: "229", hint: "across all cities" })] }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: setActiveTab }) }), _jsxs("div", { className: "flex flex-wrap items-end gap-3 border-b border-border px-4 py-4", children: [_jsx(SelectField, { label: "City", value: city, onChange: setCity, options: ['All Cities', 'Karachi', 'Lahore', 'Islamabad'] }), _jsx(SelectField, { label: "Status", value: status, onChange: setStatus, options: ['All Status', 'Active', 'On Hold', 'Inactive'] }), _jsxs("div", { className: "ml-auto w-full max-w-xs", children: [_jsx("p", { className: "mb-1 text-xs font-medium text-muted", children: "Search" }), _jsx(SearchInput, { placeholder: "Search customer or contact...", value: query, onChange: setQuery })] })] }), activeTab === 'Customers' ? (_jsxs(_Fragment, { children: [_jsx(DataTable, { rows: paged.slice, rowKey: (row) => row.id, columns: [
                                    {
                                        key: 'id',
                                        header: 'ID',
                                        render: (row) => (_jsx("span", { className: "font-semibold text-brand-700", children: row.id })),
                                    },
                                    {
                                        key: 'name',
                                        header: 'Customer',
                                        render: (row) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600", children: _jsx(Building2, { className: "h-4 w-4" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: row.name }), _jsx("p", { className: "text-xs text-muted", children: row.segment })] })] })),
                                    },
                                    { key: 'city', header: 'City', render: (row) => row.city },
                                    { key: 'contact', header: 'Contact', render: (row) => row.contact },
                                    {
                                        key: 'orders',
                                        header: 'Orders YTD',
                                        render: (row) => row.ordersYtd,
                                    },
                                    {
                                        key: 'outstanding',
                                        header: 'Outstanding',
                                        render: (row) => (_jsx("span", { className: "font-medium", children: row.outstanding })),
                                    },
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
                                                    segment: row.segment,
                                                    contact: row.contact,
                                                    phone: row.phone,
                                                    status: row.status,
                                                });
                                            }, onDelete: () => {
                                                if (window.confirm(`Remove ${row.name}?`))
                                                    deleteCustomer(row.id);
                                            } })),
                                    },
                                ] }), _jsx(Pagination, { page: paged.page, pages: paged.pages, from: paged.from, to: paged.to, total: paged.total, onPage: setPage })] })) : activeTab === 'Credit Terms' ? (_jsx(DataTable, { rows: filtered, rowKey: (row) => row.id, columns: [
                            {
                                key: 'name',
                                header: 'Customer',
                                render: (row) => _jsx("span", { className: "font-semibold", children: row.name }),
                            },
                            {
                                key: 'limit',
                                header: 'Credit Limit',
                                render: (row) => row.creditLimit,
                            },
                            {
                                key: 'out',
                                header: 'Outstanding',
                                render: (row) => row.outstanding,
                            },
                            {
                                key: 'status',
                                header: 'Account Status',
                                render: (row) => _jsx(StatusBadge, { status: row.status }),
                            },
                        ] })) : (_jsx(DataTable, { rows: filtered, rowKey: (row) => row.id, columns: [
                            {
                                key: 'name',
                                header: 'Customer',
                                render: (row) => _jsx("span", { className: "font-semibold", children: row.name }),
                            },
                            { key: 'contact', header: 'Primary Contact', render: (row) => row.contact },
                            { key: 'phone', header: 'Phone', render: (row) => row.phone },
                            { key: 'city', header: 'City', render: (row) => row.city },
                        ] }))] }), _jsxs(Modal, { open: creating || editing !== null, title: editing ? `Edit ${editing.name}` : 'Add customer', onClose: () => {
                    setCreating(false);
                    setEditing(null);
                }, submitLabel: editing ? 'Save' : 'Add Customer', onSubmit: saveCustomer, children: [_jsx(Field, { label: "Name", children: _jsx("input", { className: fieldClass, value: draft.name, onChange: (event) => setDraft({ ...draft, name: event.target.value }) }) }), _jsx(Field, { label: "City", children: _jsx("select", { className: fieldClass, value: draft.city, onChange: (event) => setDraft({ ...draft, city: event.target.value }), children: cities.map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Segment", children: _jsx("input", { className: fieldClass, value: draft.segment, onChange: (event) => setDraft({ ...draft, segment: event.target.value }) }) }), _jsx(Field, { label: "Contact", children: _jsx("input", { className: fieldClass, value: draft.contact, onChange: (event) => setDraft({ ...draft, contact: event.target.value }) }) }), _jsx(Field, { label: "Phone", children: _jsx("input", { className: fieldClass, value: draft.phone, onChange: (event) => setDraft({ ...draft, phone: event.target.value }) }) }), editing ? (_jsx(Field, { label: "Status", children: _jsx("select", { className: fieldClass, value: draft.status, onChange: (event) => setDraft({ ...draft, status: event.target.value }), children: ['Active', 'On Hold', 'Inactive'].map((item) => (_jsx("option", { children: item }, item))) }) })) : null] })] }));
}
