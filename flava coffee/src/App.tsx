import { useEffect, useRef } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from 'react-router-dom'
import { DesktopLayout } from './components/desktop/DesktopLayout'
import { MobileLayout } from './components/mobile/MobileLayout'
import { useIsDesktop } from './hooks/useIsDesktop'
import { CustomersPage } from './pages/CustomersPage'
import { DesktopBilling } from './pages/desktop/DesktopBilling'
import { DesktopCustomers } from './pages/desktop/DesktopCustomers'
import { DesktopDashboard } from './pages/desktop/DesktopDashboard'
import { DesktopInventory } from './pages/desktop/DesktopInventory'
import { DesktopReports } from './pages/desktop/DesktopReports'
import { DesktopSales } from './pages/desktop/DesktopSales'
import { DesktopSettings } from './pages/desktop/DesktopSettings'
import { DesktopUsers } from './pages/desktop/DesktopUsers'
import { DesktopWarehouses } from './pages/desktop/DesktopWarehouses'
import { DispatchPage } from './pages/DispatchPage'
import { HomePage } from './pages/HomePage'
import { InventoryPage } from './pages/InventoryPage'
import { InvoicePage } from './pages/InvoicePage'
import { MorePage } from './pages/MorePage'
import { OrderApprovalPage } from './pages/OrderApprovalPage'
import { OrdersPage } from './pages/OrdersPage'
import { SettingsPage } from './pages/SettingsPage'
import { UsersPage } from './pages/UsersPage'
import { WarehousesPage } from './pages/WarehousesPage'
import { OpsProvider } from './store/OpsProvider'

function DesktopApp() {
  return (
    <div className="desktop-app min-h-screen" data-viewport="desktop">
      <Routes>
        <Route element={<DesktopLayout />}>
          <Route index element={<DesktopDashboard />} />
          <Route path="sales" element={<DesktopSales />} />
          <Route path="inventory" element={<DesktopInventory />} />
          <Route path="warehouses" element={<DesktopWarehouses />} />
          <Route path="customers" element={<DesktopCustomers />} />
          <Route path="billing" element={<DesktopBilling />} />
          <Route path="reports" element={<DesktopReports />} />
          <Route path="users" element={<DesktopUsers />} />
          <Route path="settings" element={<DesktopSettings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  )
}

function MobileApp() {
  return (
    <div className="mobile-app min-h-screen" data-viewport="mobile">
      <Routes>
        <Route element={<MobileLayout />}>
          <Route index element={<HomePage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="orders/:orderId" element={<OrderApprovalPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="dispatch" element={<DispatchPage />} />
          <Route path="invoice" element={<InvoicePage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="warehouses" element={<WarehousesPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="more" element={<MorePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  )
}

function ViewportRoot() {
  const isDesktop = useIsDesktop()
  const navigate = useNavigate()
  const previous = useRef<boolean | null>(null)

  useEffect(() => {
    document.documentElement.dataset.viewport = isDesktop ? 'desktop' : 'mobile'

    if (previous.current !== null && previous.current !== isDesktop) {
      navigate('/', { replace: true })
    }
    previous.current = isDesktop
  }, [isDesktop, navigate])

  return isDesktop ? <DesktopApp /> : <MobileApp />
}

export default function App() {
  return (
    <BrowserRouter>
      <OpsProvider>
        <ViewportRoot />
      </OpsProvider>
    </BrowserRouter>
  )
}
