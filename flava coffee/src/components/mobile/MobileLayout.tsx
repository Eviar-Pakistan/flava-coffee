import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'

export function MobileLayout() {
  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-surface">
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  )
}
