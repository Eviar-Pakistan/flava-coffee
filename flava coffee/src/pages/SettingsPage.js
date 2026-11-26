import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, PrimaryButton } from '../components/mobile/ui';
import { useOps } from '../store/OpsProvider';
export function SettingsPage() {
    const { data, saveSettings } = useOps();
    const [orgName, setOrgName] = useState(data.settings.orgName);
    const [notifyOrders, setNotifyOrders] = useState(data.settings.notifyOrders);
    const [notifyStock, setNotifyStock] = useState(data.settings.notifyLowStock);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Settings", subtitle: "Preferences & profile", showBack: true }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsxs(Card, { className: "space-y-3 p-4", children: [_jsx("p", { className: "text-sm font-bold", children: "Organization" }), _jsxs("label", { className: "block text-xs font-medium text-muted", children: ["Company name", _jsx("input", { value: orgName, onChange: (e) => setOrgName(e.target.value), className: "mt-1.5 w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [_jsxs("div", { className: "rounded-xl bg-surface px-3 py-2", children: [_jsx("p", { className: "text-muted", children: "Currency" }), _jsx("p", { className: "mt-0.5 font-semibold", children: data.settings.currency })] }), _jsxs("div", { className: "rounded-xl bg-surface px-3 py-2", children: [_jsx("p", { className: "text-muted", children: "Sales tax" }), _jsxs("p", { className: "mt-0.5 font-semibold", children: [data.settings.tax, "%"] })] })] })] }), _jsxs(Card, { className: "space-y-2 p-4", children: [_jsx("p", { className: "text-sm font-bold", children: "Alerts" }), [
                                {
                                    label: 'New order alerts',
                                    checked: notifyOrders,
                                    set: setNotifyOrders,
                                },
                                {
                                    label: 'Low stock alerts',
                                    checked: notifyStock,
                                    set: setNotifyStock,
                                },
                            ].map((item) => (_jsxs("label", { className: "flex items-center justify-between rounded-xl border border-border px-3 py-3", children: [_jsx("span", { className: "text-sm font-medium", children: item.label }), _jsx("input", { type: "checkbox", checked: item.checked, onChange: (e) => item.set(e.target.checked), className: "h-4 w-4 accent-brand-600" })] }, item.label)))] }), _jsxs(Card, { className: "p-4", children: [_jsx("p", { className: "text-sm font-bold", children: "Signed in as" }), _jsx("p", { className: "mt-1 text-xs text-muted", children: "National Manager \u00B7 All regions" }), _jsx("p", { className: "mt-2 text-sm font-semibold", children: "nida@flava.pk" })] }), _jsx(PrimaryButton, { onClick: () => saveSettings({
                            orgName: orgName.trim() || data.settings.orgName,
                            notifyOrders,
                            notifyLowStock: notifyStock,
                        }), children: "Save Changes" })] })] }));
}
