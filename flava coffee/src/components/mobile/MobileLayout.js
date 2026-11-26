import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';
export function MobileLayout() {
    return (_jsxs("div", { className: "relative flex h-[100dvh] w-full flex-col overflow-hidden bg-surface", children: [_jsx("div", { className: "flex-1 overflow-y-auto", children: _jsx(Outlet, {}) }), _jsx(BottomNav, {})] }));
}
