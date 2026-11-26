import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { PageHeader, Panel, PrimaryButton, SelectField, } from '../../components/desktop/ui';
import { useOps } from '../../store/OpsProvider';
export function DesktopSettings() {
    const { data, saveSettings } = useOps();
    const saved = data.settings;
    const [orgName, setOrgName] = useState(saved.orgName);
    const [currency, setCurrency] = useState(saved.currency);
    const [tax, setTax] = useState(saved.tax);
    const [defaultWarehouse, setDefaultWarehouse] = useState(saved.defaultWarehouse);
    const [notifyOrders, setNotifyOrders] = useState(saved.notifyOrders);
    const [notifyLowStock, setNotifyLowStock] = useState(saved.notifyLowStock);
    const [notifyOverdue, setNotifyOverdue] = useState(saved.notifyOverdue);
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Settings", subtitle: "Organization preferences and system configuration.", action: _jsx(PrimaryButton, { onClick: () => saveSettings({
                        orgName: orgName.trim() || saved.orgName,
                        currency,
                        tax,
                        defaultWarehouse,
                        notifyOrders,
                        notifyLowStock,
                        notifyOverdue,
                    }), children: "Save Changes" }) }), _jsxs("div", { className: "grid gap-6 xl:grid-cols-2", children: [_jsxs(Panel, { className: "p-5", children: [_jsx("h2", { className: "text-sm font-semibold", children: "Organization" }), _jsx("p", { className: "mt-1 text-xs text-muted", children: "Brand and billing defaults" }), _jsxs("div", { className: "mt-4 space-y-4", children: [_jsxs("label", { className: "block text-xs font-medium text-muted", children: ["Company name", _jsx("input", { value: orgName, onChange: (e) => setOrgName(e.target.value), className: "mt-1.5 w-full rounded-lg border border-border px-3 py-2 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" })] }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsx(SelectField, { label: "Currency", value: currency, onChange: setCurrency, options: ['PKR', 'USD', 'AED'] }), _jsxs("label", { className: "flex min-w-[140px] flex-col gap-1 text-xs font-medium text-muted", children: ["Sales tax %", _jsx("input", { value: tax, onChange: (e) => setTax(e.target.value), className: "rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" })] })] }), _jsx(SelectField, { label: "Default warehouse", value: defaultWarehouse, onChange: setDefaultWarehouse, options: ['Karachi (KHI)', 'Lahore (LHE)', 'Islamabad (ISB)'] })] })] }), _jsxs(Panel, { className: "p-5", children: [_jsx("h2", { className: "text-sm font-semibold", children: "Notifications" }), _jsx("p", { className: "mt-1 text-xs text-muted", children: "Email alerts for ops events" }), _jsx("div", { className: "mt-4 space-y-3", children: [
                                    {
                                        label: 'New order submitted',
                                        checked: notifyOrders,
                                        set: setNotifyOrders,
                                    },
                                    {
                                        label: 'Low stock threshold reached',
                                        checked: notifyLowStock,
                                        set: setNotifyLowStock,
                                    },
                                    {
                                        label: 'Invoice overdue',
                                        checked: notifyOverdue,
                                        set: setNotifyOverdue,
                                    },
                                ].map((item) => (_jsxs("label", { className: "flex cursor-pointer items-center justify-between rounded-xl border border-border px-4 py-3", children: [_jsx("span", { className: "text-sm font-medium", children: item.label }), _jsx("input", { type: "checkbox", checked: item.checked, onChange: (e) => item.set(e.target.checked), className: "h-4 w-4 accent-brand-600" })] }, item.label))) })] }), _jsxs(Panel, { className: "p-5 xl:col-span-2", children: [_jsx("h2", { className: "text-sm font-semibold", children: "Cities & Coverage" }), _jsx("p", { className: "mt-1 text-xs text-muted", children: "Active operating cities for Flava B2B coffee distribution" }), _jsx("div", { className: "mt-4 grid gap-3 sm:grid-cols-3", children: ['Karachi', 'Lahore', 'Islamabad'].map((city) => (_jsxs("div", { className: "rounded-xl border border-border bg-surface/60 px-4 py-3", children: [_jsx("p", { className: "font-semibold", children: city }), _jsx("p", { className: "mt-1 text-xs text-emerald-600", children: "Enabled" })] }, city))) })] })] })] }));
}
