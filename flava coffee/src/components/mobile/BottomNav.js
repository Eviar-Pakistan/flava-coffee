import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Boxes, ClipboardList, Home, MoreHorizontal, Truck } from 'lucide-react';
import { NavLink } from 'react-router-dom';
const items = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/orders', label: 'Orders', icon: ClipboardList },
    { to: '/inventory', label: 'Inventory', icon: Boxes },
    { to: '/dispatch', label: 'Dispatch', icon: Truck },
    { to: '/more', label: 'More', icon: MoreHorizontal },
];
export function BottomNav() {
    return (_jsx("nav", { className: "absolute inset-x-0 bottom-0 z-30 border-t border-border bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur", children: _jsx("div", { className: "flex items-center justify-around", children: items.map(({ to, label, icon: Icon, end }) => (_jsx(NavLink, { to: to, end: end, className: ({ isActive }) => `flex min-w-[3.5rem] flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] font-semibold transition ${isActive ? 'text-brand-600' : 'text-muted'}`, children: ({ isActive }) => (_jsxs(_Fragment, { children: [_jsx(Icon, { className: "h-5 w-5", strokeWidth: isActive ? 2.4 : 2 }), label] })) }, to))) }) }));
}
