import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useRef, useState, } from 'react';
import { customerList, desktopInventory, desktopInvoices, desktopOrders, dispatches, inventoryItems, mobileOrders, paymentList, receiptList, teamUsers, warehouseList, warehouses, } from '../data/mockData';
const STORAGE_KEY = 'flava-coffee-ops';
const APP_TODAY = new Date(2025, 3, 15);
const defaultSettings = () => ({
    orgName: 'Flava Coffee Operations',
    currency: 'PKR',
    tax: '8',
    defaultWarehouse: 'Karachi (KHI)',
    notifyOrders: true,
    notifyLowStock: true,
    notifyOverdue: true,
});
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
function seedOrders() {
    const desktop = clone(desktopOrders);
    const ids = new Set(desktop.map((order) => order.id));
    const extra = clone(mobileOrders).filter((order) => !ids.has(order.id));
    return [...desktop, ...extra];
}
function seedLogs() {
    const inbound = desktopInventory.slice(0, 4).map((item, index) => ({
        logId: `IN-${880 + index}`,
        product: item.product,
        qty: 40 + index * 5,
        location: item.location,
        party: 'Import — Karachi Port',
        direction: 'Inbound',
    }));
    const outbound = desktopInventory.slice(0, 4).map((item, index) => ({
        logId: `OUT-${880 + index}`,
        product: item.product,
        qty: 15 + index * 3,
        location: item.location,
        party: 'Transfer / Dispatch',
        direction: 'Outbound',
    }));
    return [...inbound, ...outbound];
}
function defaultData() {
    return {
        orders: seedOrders(),
        customers: clone(customerList),
        warehouses: clone(warehouseList),
        hubs: clone(warehouses),
        desktopInventory: clone(desktopInventory),
        mobileInventory: clone(inventoryItems),
        invoices: clone(desktopInvoices),
        receipts: clone(receiptList),
        payments: clone(paymentList),
        users: clone(teamUsers),
        dispatches: clone(dispatches),
        stockLogs: seedLogs(),
        settings: defaultSettings(),
        notifications: [
            {
                id: 'n1',
                title: 'New order ORD-2841',
                detail: 'Café Aroma submitted an order for Karachi.',
                time: '15 min ago',
                read: false,
            },
            {
                id: 'n2',
                title: 'Low stock',
                detail: 'Kenya AA is below the Lahore threshold.',
                time: '1 hr ago',
                read: false,
            },
            {
                id: 'n3',
                title: 'Invoice overdue',
                detail: 'INV-1089 for Roast House PK is overdue.',
                time: '2 days ago',
                read: true,
            },
        ],
    };
}
function isOpsData(value) {
    if (!value || typeof value !== 'object')
        return false;
    const data = value;
    return (Array.isArray(data.orders) &&
        Array.isArray(data.customers) &&
        Array.isArray(data.warehouses) &&
        Array.isArray(data.invoices) &&
        Array.isArray(data.users) &&
        !!data.settings &&
        typeof data.settings.orgName === 'string');
}
function loadData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return defaultData();
        const parsed = JSON.parse(raw);
        if (!isOpsData(parsed))
            return defaultData();
        return {
            ...defaultData(),
            ...parsed,
            settings: { ...defaultSettings(), ...parsed.settings },
        };
    }
    catch {
        return defaultData();
    }
}
function nextId(ids, prefix) {
    const numbers = ids.map((id) => {
        const match = id.match(/(\d+)$/);
        return match ? Number(match[1]) : 0;
    });
    const next = Math.max(0, ...numbers) + 1;
    const sample = ids.find((id) => id.startsWith(prefix)) ?? ids[0] ?? '';
    const width = sample.match(/(\d+)$/)?.[1].length ?? 4;
    return `${prefix}${String(next).padStart(width, '0')}`;
}
export function money(amount) {
    return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function displayDate(date = APP_TODAY) {
    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}
export function matchesDateRange(date, range) {
    if (range.startsWith('All'))
        return true;
    const [day, monthName, year] = date.split(' ');
    const month = MONTHS.indexOf(monthName ?? '');
    if (!day || month < 0 || !year)
        return true;
    const parsed = new Date(Number(year), month, Number(day));
    if (range === 'This quarter') {
        return parsed >= new Date(2025, 3, 1) && parsed <= new Date(2025, 5, 30);
    }
    if (range === 'YTD')
        return parsed.getFullYear() === 2025 && parsed <= APP_TODAY;
    const start = new Date(APP_TODAY);
    if (range === 'Last 7 days')
        start.setDate(start.getDate() - 7);
    else if (range === 'Last 30 days')
        start.setDate(start.getDate() - 30);
    else
        return true;
    return parsed >= start && parsed <= APP_TODAY;
}
const CITY_CODE = {
    Karachi: 'KHI',
    Lahore: 'LHE',
    Islamabad: 'ISB',
};
const HUB_ID = {
    'Karachi (KHI)': 'karachi',
    'Lahore (LHE)': 'lahore',
    'Islamabad (ISB)': 'islamabad',
};
function stockStatus(available) {
    if (available <= 0)
        return 'Out of Stock';
    if (available < 80)
        return 'Low Stock';
    return 'In Stock';
}
function warehouseCode(city, existing) {
    const abbr = CITY_CODE[city] ?? city.slice(0, 3).toUpperCase();
    const numbers = existing
        .filter((code) => code.startsWith(`${abbr}-`))
        .map((code) => Number(code.split('-')[1]) || 0);
    const next = Math.max(0, ...numbers) + 1;
    return `${abbr}-${String(next).padStart(2, '0')}`;
}
const OpsContext = createContext(null);
export function OpsProvider({ children }) {
    const [data, setData] = useState(loadData);
    const [toast, setToast] = useState(null);
    const [salesQuery, setSalesQuery] = useState('');
    const toastTimer = useRef(null);
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
        catch {
            // Private mode or a full quota leaves the in-memory copy in place.
        }
    }, [data]);
    useEffect(() => {
        return () => {
            if (toastTimer.current)
                window.clearTimeout(toastTimer.current);
        };
    }, []);
    const flash = (message) => {
        setToast(message);
        if (toastTimer.current)
            window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(() => setToast(null), 2400);
    };
    const value = useMemo(() => {
        const pushNotice = (current, title, detail) => [
            {
                id: `n-${Date.now()}`,
                title,
                detail,
                time: 'Just now',
                read: false,
            },
            ...current.notifications,
        ];
        return {
            data,
            toast,
            salesQuery,
            setSalesQuery,
            addOrder: (input) => {
                const id = nextId(data.orders.map((order) => order.id), 'ORD-');
                const order = {
                    id,
                    customer: input.customer.trim(),
                    city: input.city,
                    amount: input.amount,
                    date: displayDate(),
                    status: input.status ?? 'Pending',
                    note: input.note?.trim() || undefined,
                };
                setData((current) => ({
                    ...current,
                    orders: [order, ...current.orders],
                    notifications: current.settings.notifyOrders
                        ? pushNotice(current, `New order ${id}`, `${order.customer} · ${order.city} · ${order.amount}`)
                        : current.notifications,
                }));
                flash(`${id} saved`);
            },
            updateOrder: (id, patch) => {
                setData((current) => ({
                    ...current,
                    orders: current.orders.map((order) => (order.id === id ? { ...order, ...patch } : order)),
                }));
                flash(`${id} updated`);
            },
            deleteOrder: (id) => {
                setData((current) => ({
                    ...current,
                    orders: current.orders.filter((order) => order.id !== id),
                }));
                flash(`${id} removed`);
            },
            decideOrder: (id, decision, warehouse, note) => {
                setData((current) => {
                    const order = current.orders.find((item) => item.id === id);
                    const orders = current.orders.map((item) => item.id === id ? { ...item, status: decision, warehouse, note } : item);
                    let nextDispatches = current.dispatches;
                    if (decision === 'Approved' && order && !current.dispatches.some((item) => item.orderId === id)) {
                        nextDispatches = [
                            {
                                id: nextId(current.dispatches.map((item) => item.id), 'DSP-'),
                                orderId: id,
                                customer: order.customer,
                                city: order.city,
                                status: 'Preparing',
                                step: 0,
                            },
                            ...current.dispatches,
                        ];
                    }
                    if (decision === 'Rejected') {
                        nextDispatches = current.dispatches.filter((item) => item.orderId !== id);
                    }
                    return { ...current, orders, dispatches: nextDispatches };
                });
                flash(decision === 'Approved' ? `${id} approved` : `${id} rejected`);
            },
            addCustomer: (input) => {
                const id = nextId(data.customers.map((customer) => customer.id), 'CUS-');
                const customer = {
                    id,
                    name: input.name.trim(),
                    city: input.city,
                    segment: input.segment.trim() || 'Café Chain',
                    contact: input.contact.trim(),
                    phone: input.phone.trim(),
                    creditLimit: 'PKR 1.0M',
                    outstanding: 'PKR 0',
                    ordersYtd: 0,
                    status: 'Active',
                };
                setData((current) => ({ ...current, customers: [customer, ...current.customers] }));
                flash(`${customer.name} added`);
            },
            updateCustomer: (id, patch) => {
                setData((current) => ({
                    ...current,
                    customers: current.customers.map((customer) => customer.id === id ? { ...customer, ...patch } : customer),
                }));
                flash('Customer updated');
            },
            deleteCustomer: (id) => {
                setData((current) => ({
                    ...current,
                    customers: current.customers.filter((customer) => customer.id !== id),
                }));
                flash('Customer removed');
            },
            addWarehouse: (input) => {
                const code = warehouseCode(input.city, data.warehouses.map((warehouse) => warehouse.code));
                const warehouse = {
                    code,
                    name: input.name.trim(),
                    city: input.city,
                    operator: input.operator.trim() || 'Flava In-House',
                    capacityMt: input.capacityMt,
                    usedMt: 0,
                    skus: 0,
                    value: 'PKR 0',
                    manager: input.manager.trim(),
                    status: 'Operational',
                };
                setData((current) => {
                    const hubId = input.city.toLowerCase();
                    const hubs = current.hubs.some((hub) => hub.id === hubId)
                        ? current.hubs
                        : [
                            ...current.hubs,
                            {
                                id: hubId,
                                name: input.city,
                                operator: warehouse.operator,
                                totalStock: '0 MT',
                                skus: 0,
                                value: 'PKR 0',
                            },
                        ];
                    return { ...current, warehouses: [warehouse, ...current.warehouses], hubs };
                });
                flash(`${code} added`);
            },
            updateWarehouse: (code, patch) => {
                setData((current) => ({
                    ...current,
                    warehouses: current.warehouses.map((warehouse) => warehouse.code === code ? { ...warehouse, ...patch } : warehouse),
                }));
                flash(`${code} updated`);
            },
            deleteWarehouse: (code) => {
                setData((current) => ({
                    ...current,
                    warehouses: current.warehouses.filter((warehouse) => warehouse.code !== code),
                }));
                flash(`${code} removed`);
            },
            transferStock: ({ from, to, product, bags }) => {
                if (from === to)
                    return 'Choose two different warehouses.';
                if (!Number.isFinite(bags) || bags <= 0)
                    return 'Enter a bag quantity greater than zero.';
                const source = data.desktopInventory.find((item) => item.product === product && item.location === from);
                if (!source)
                    return `${product} is not stocked at ${from}.`;
                if (source.available < bags)
                    return `Only ${source.available} bags are available at ${from}.`;
                setData((current) => {
                    const items = current.desktopInventory.map((item) => ({ ...item }));
                    const sourceIndex = items.findIndex((item) => item.product === product && item.location === from);
                    if (sourceIndex < 0)
                        return current;
                    const sourceItem = items[sourceIndex];
                    const sourceNext = {
                        ...sourceItem,
                        bags: sourceItem.bags - bags,
                        available: sourceItem.available - bags,
                        status: stockStatus(sourceItem.available - bags),
                    };
                    const destIndex = items.findIndex((item) => item.product === product && item.location === to);
                    const destNext = destIndex >= 0
                        ? {
                            ...items[destIndex],
                            bags: items[destIndex].bags + bags,
                            available: items[destIndex].available + bags,
                            status: stockStatus(items[destIndex].available + bags),
                        }
                        : {
                            ...sourceItem,
                            bags,
                            reserved: 0,
                            available: bags,
                            location: to,
                            status: stockStatus(bags),
                        };
                    const rest = items.filter((_, index) => index !== sourceIndex && index !== destIndex);
                    const desktopInventoryNext = [destNext, sourceNext, ...rest];
                    const fromHub = HUB_ID[from];
                    const toHub = HUB_ID[to];
                    const mobileInventory = current.mobileInventory.map((item) => ({ ...item }));
                    if (fromHub) {
                        const mobileSource = mobileInventory.find((item) => item.name === product && item.warehouse === fromHub);
                        if (mobileSource) {
                            mobileSource.bags = Math.max(0, mobileSource.bags - bags);
                            mobileSource.status = stockStatus(mobileSource.bags);
                        }
                    }
                    if (toHub) {
                        const mobileDest = mobileInventory.find((item) => item.name === product && item.warehouse === toHub);
                        const template = current.mobileInventory.find((item) => item.name === product);
                        if (mobileDest) {
                            mobileDest.bags += bags;
                            mobileDest.status = stockStatus(mobileDest.bags);
                        }
                        else if (template) {
                            mobileInventory.push({
                                ...template,
                                bags,
                                warehouse: toHub,
                                status: stockStatus(bags),
                            });
                        }
                    }
                    const outId = nextId(current.stockLogs.filter((log) => log.direction === 'Outbound').map((log) => log.logId), 'OUT-');
                    const inId = nextId(current.stockLogs.filter((log) => log.direction === 'Inbound').map((log) => log.logId), 'IN-');
                    const logs = [
                        {
                            logId: outId,
                            product,
                            qty: bags,
                            location: from,
                            party: `Transfer to ${to}`,
                            direction: 'Outbound',
                        },
                        {
                            logId: inId,
                            product,
                            qty: bags,
                            location: to,
                            party: `Transfer from ${from}`,
                            direction: 'Inbound',
                        },
                        ...current.stockLogs,
                    ];
                    const low = sourceNext.available < 80;
                    return {
                        ...current,
                        desktopInventory: desktopInventoryNext,
                        mobileInventory,
                        stockLogs: logs,
                        notifications: low && current.settings.notifyLowStock
                            ? pushNotice(current, 'Low stock', `${product} has ${sourceNext.available} bags left at ${from}.`)
                            : current.notifications,
                    };
                });
                flash(`Moved ${bags} bags of ${product}`);
                return null;
            },
            addInvoice: (input) => {
                const id = nextId(data.invoices.map((invoice) => invoice.id), 'INV-');
                const invoice = {
                    id,
                    orderId: input.orderId.trim() || '—',
                    customer: input.customer,
                    city: input.city,
                    date: displayDate(),
                    amount: input.amount,
                    status: input.status,
                };
                setData((current) => ({
                    ...current,
                    invoices: [invoice, ...current.invoices],
                    notifications: input.status === 'Overdue' && current.settings.notifyOverdue
                        ? pushNotice(current, 'Invoice overdue', `${id} for ${invoice.customer} is overdue.`)
                        : current.notifications,
                }));
                flash(`${id} created`);
            },
            updateInvoice: (id, patch) => {
                setData((current) => ({
                    ...current,
                    invoices: current.invoices.map((invoice) => invoice.id === id ? { ...invoice, ...patch } : invoice),
                }));
                flash(`${id} updated`);
            },
            deleteInvoice: (id) => {
                setData((current) => ({
                    ...current,
                    invoices: current.invoices.filter((invoice) => invoice.id !== id),
                }));
                flash(`${id} removed`);
            },
            inviteUser: (input) => {
                const id = nextId(data.users.map((user) => user.id), 'USR-');
                const user = {
                    id,
                    name: input.name.trim(),
                    email: input.email.trim(),
                    role: input.role,
                    city: input.city,
                    team: input.team,
                    lastActive: 'Invited',
                    status: 'Invited',
                };
                setData((current) => ({ ...current, users: [user, ...current.users] }));
                flash(`${user.name} created`);
            },
            updateUser: (id, patch) => {
                setData((current) => ({
                    ...current,
                    users: current.users.map((user) => (user.id === id ? { ...user, ...patch } : user)),
                }));
                flash('User updated');
            },
            deleteUser: (id) => {
                setData((current) => ({
                    ...current,
                    users: current.users.filter((user) => user.id !== id),
                }));
                flash('User removed');
            },
            saveSettings: (patch) => {
                setData((current) => ({ ...current, settings: { ...current.settings, ...patch } }));
                flash('Settings saved');
            },
            markNotificationRead: (id) => {
                setData((current) => ({
                    ...current,
                    notifications: current.notifications.map((item) => item.id === id ? { ...item, read: true } : item),
                }));
            },
            markAllNotificationsRead: () => {
                setData((current) => ({
                    ...current,
                    notifications: current.notifications.map((item) => ({ ...item, read: true })),
                }));
            },
        };
    }, [data, salesQuery, toast]);
    return (_jsxs(OpsContext.Provider, { value: value, children: [children, toast ? (_jsx("div", { className: "fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-lg", children: toast })) : null] }));
}
export function useOps() {
    const context = useContext(OpsContext);
    if (!context)
        throw new Error('useOps must be used within OpsProvider');
    return context;
}
export function paginate(rows, page, pageSize = 5) {
    const pages = Math.max(1, Math.ceil(rows.length / pageSize));
    const current = Math.min(Math.max(page, 1), pages);
    const start = (current - 1) * pageSize;
    return {
        page: current,
        pages,
        slice: rows.slice(start, start + pageSize),
        from: rows.length === 0 ? 0 : start + 1,
        to: Math.min(start + pageSize, rows.length),
        total: rows.length,
    };
}
