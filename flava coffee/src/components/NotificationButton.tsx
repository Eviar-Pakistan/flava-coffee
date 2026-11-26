import { Bell } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useOps } from '../store/OpsProvider'

export function NotificationButton() {
  const { data, markNotificationRead, markAllNotificationsRead } = useOps()
  const notifications = data.notifications
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const unread = notifications.filter((item) => !item.read).length

  useEffect(() => {
    if (!open) return
    const onDoc = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="relative rounded-lg p-2 text-muted transition hover:bg-surface hover:text-ink"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Bell className="h-5 w-5" />
        {unread > 0 ? (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-600" />
        ) : null}
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-40 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-white shadow-lg">
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <p className="text-sm font-semibold">Notifications</p>
            {unread > 0 ? (
              <button
                type="button"
                className="text-xs font-semibold text-brand-700"
                onClick={markAllNotificationsRead}
              >
                Mark all read
              </button>
            ) : null}
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-muted">No notifications</li>
            ) : (
              notifications.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`block w-full px-3 py-3 text-left hover:bg-surface ${
                      item.read ? '' : 'bg-brand-50/60'
                    }`}
                    onClick={() => markNotificationRead(item.id)}
                  >
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-0.5 text-xs text-muted">{item.detail}</p>
                    <p className="mt-1 text-[11px] text-muted">{item.time}</p>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
