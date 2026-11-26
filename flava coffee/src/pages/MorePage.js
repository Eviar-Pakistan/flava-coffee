import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Building2, ChevronRight, FileText, Settings, Users, Warehouse, } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card } from '../components/mobile/ui';
const links = [
    {
        to: '/invoice',
        label: 'Invoice & Billing',
        hint: 'Invoices, receipts, payments',
        icon: FileText,
    },
    {
        to: '/customers',
        label: 'Customers',
        hint: 'Accounts, credit & contacts',
        icon: Building2,
    },
    {
        to: '/warehouses',
        label: 'Warehouses',
        hint: 'Capacity and operators',
        icon: Warehouse,
    },
    {
        to: '/users',
        label: 'Users & Teams',
        hint: 'Roles and city coverage',
        icon: Users,
    },
    {
        to: '/settings',
        label: 'Settings',
        hint: 'Preferences and profile',
        icon: Settings,
    },
];
export function MorePage() {
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "More", subtitle: "Tools & shortcuts" }), _jsx("div", { className: "space-y-2.5 px-4 py-4", children: links.map(({ to, label, hint, icon: Icon }) => (_jsx(Link, { to: to, children: _jsxs(Card, { className: "mb-2.5 flex items-center gap-3 p-3.5 active:bg-slate-50", children: [_jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600", children: _jsx(Icon, { className: "h-5 w-5" }) }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-sm font-bold", children: label }), _jsx("p", { className: "text-[11px] text-muted", children: hint })] }), _jsx(ChevronRight, { className: "h-4 w-4 text-muted" })] }) }, label))) })] }));
}
