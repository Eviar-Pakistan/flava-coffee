import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate, } from 'react-router-dom';
import { DesktopLayout } from './components/desktop/DesktopLayout';
import { MobileLayout } from './components/mobile/MobileLayout';
import { useIsDesktop } from './hooks/useIsDesktop';
import { CustomersPage } from './pages/CustomersPage';
import { DesktopBilling } from './pages/desktop/DesktopBilling';
import { DesktopCustomers } from './pages/desktop/DesktopCustomers';
import { DesktopDashboard } from './pages/desktop/DesktopDashboard';
import { DesktopInventory } from './pages/desktop/DesktopInventory';
import { DesktopReports } from './pages/desktop/DesktopReports';
import { DesktopSales } from './pages/desktop/DesktopSales';
import { DesktopSettings } from './pages/desktop/DesktopSettings';
import { DesktopUsers } from './pages/desktop/DesktopUsers';
import { DesktopWarehouses } from './pages/desktop/DesktopWarehouses';
import { DispatchPage } from './pages/DispatchPage';
import { HomePage } from './pages/HomePage';
import { InventoryPage } from './pages/InventoryPage';
import { InvoicePage } from './pages/InvoicePage';
import { MorePage } from './pages/MorePage';
import { OrderApprovalPage } from './pages/OrderApprovalPage';
import { OrdersPage } from './pages/OrdersPage';
import { SettingsPage } from './pages/SettingsPage';
import { UsersPage } from './pages/UsersPage';
import { WarehousesPage } from './pages/WarehousesPage';
import { OpsProvider } from './store/OpsProvider';
function DesktopApp() {
    return (_jsx("div", { className: "desktop-app min-h-screen", "data-viewport": "desktop", children: _jsx(Routes, { children: _jsxs(Route, { element: _jsx(DesktopLayout, {}), children: [_jsx(Route, { index: true, element: _jsx(DesktopDashboard, {}) }), _jsx(Route, { path: "sales", element: _jsx(DesktopSales, {}) }), _jsx(Route, { path: "inventory", element: _jsx(DesktopInventory, {}) }), _jsx(Route, { path: "warehouses", element: _jsx(DesktopWarehouses, {}) }), _jsx(Route, { path: "customers", element: _jsx(DesktopCustomers, {}) }), _jsx(Route, { path: "billing", element: _jsx(DesktopBilling, {}) }), _jsx(Route, { path: "reports", element: _jsx(DesktopReports, {}) }), _jsx(Route, { path: "users", element: _jsx(DesktopUsers, {}) }), _jsx(Route, { path: "settings", element: _jsx(DesktopSettings, {}) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }) }) }));
}
function MobileApp() {
    return (_jsx("div", { className: "mobile-app min-h-screen", "data-viewport": "mobile", children: _jsx(Routes, { children: _jsxs(Route, { element: _jsx(MobileLayout, {}), children: [_jsx(Route, { index: true, element: _jsx(HomePage, {}) }), _jsx(Route, { path: "orders", element: _jsx(OrdersPage, {}) }), _jsx(Route, { path: "orders/:orderId", element: _jsx(OrderApprovalPage, {}) }), _jsx(Route, { path: "inventory", element: _jsx(InventoryPage, {}) }), _jsx(Route, { path: "dispatch", element: _jsx(DispatchPage, {}) }), _jsx(Route, { path: "invoice", element: _jsx(InvoicePage, {}) }), _jsx(Route, { path: "customers", element: _jsx(CustomersPage, {}) }), _jsx(Route, { path: "warehouses", element: _jsx(WarehousesPage, {}) }), _jsx(Route, { path: "users", element: _jsx(UsersPage, {}) }), _jsx(Route, { path: "settings", element: _jsx(SettingsPage, {}) }), _jsx(Route, { path: "more", element: _jsx(MorePage, {}) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }) }) }));
}
function ViewportRoot() {
    const isDesktop = useIsDesktop();
    const navigate = useNavigate();
    const previous = useRef(null);
    useEffect(() => {
        document.documentElement.dataset.viewport = isDesktop ? 'desktop' : 'mobile';
        if (previous.current !== null && previous.current !== isDesktop) {
            navigate('/', { replace: true });
        }
        previous.current = isDesktop;
    }, [isDesktop, navigate]);
    return isDesktop ? _jsx(DesktopApp, {}) : _jsx(MobileApp, {});
}
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsx(OpsProvider, { children: _jsx(ViewportRoot, {}) }) }));
}
