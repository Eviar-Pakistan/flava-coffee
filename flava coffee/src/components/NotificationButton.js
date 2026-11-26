import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bell } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useOps } from '../store/OpsProvider';
export function NotificationButton() {
    const { data, markNotificationRead, markAllNotificationsRead } = useOps();
    const notifications = data.notifications;
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);
    const unread = notifications.filter((item) => !item.read).length;
    useEffect(() => {
        if (!open)
            return;
        const onDoc = (event) => {
            if (!rootRef.current?.contains(event.target))
                setOpen(false);
        };
        document.addEventListener('mousedown', onDoc);
        return () => document.removeEventListener('mousedown', onDoc);
    }, [open]);
    return (_jsxs("div", { ref: rootRef, className: "relative", children: [_jsxs("button", { type: "button", className: "relative rounded-lg p-2 text-muted transition hover:bg-surface hover:text-ink", "aria-label": "Notifications", "aria-expanded": open, onClick: () => setOpen((value) => !value), children: [_jsx(Bell, { className: "h-5 w-5" }), unread > 0 ? (_jsx("span", { className: "absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-600" })) : null] }), open ? (_jsxs("div", { className: "absolute right-0 top-full z-40 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-white shadow-lg", children: [_jsxs("div", { className: "flex items-center justify-between border-b border-border px-3 py-2", children: [_jsx("p", { className: "text-sm font-semibold", children: "Notifications" }), unread > 0 ? (_jsx("button", { type: "button", className: "text-xs font-semibold text-brand-700", onClick: markAllNotificationsRead, children: "Mark all read" })) : null] }), _jsx("ul", { className: "max-h-80 overflow-y-auto", children: notifications.length === 0 ? (_jsx("li", { className: "px-3 py-6 text-center text-sm text-muted", children: "No notifications" })) : (notifications.map((item) => (_jsx("li", { children: _jsxs("button", { type: "button", className: `block w-full px-3 py-3 text-left hover:bg-surface ${item.read ? '' : 'bg-brand-50/60'}`, onClick: () => markNotificationRead(item.id), children: [_jsx("p", { className: "text-sm font-semibold", children: item.title }), _jsx("p", { className: "mt-0.5 text-xs text-muted", children: item.detail }), _jsx("p", { className: "mt-1 text-[11px] text-muted", children: item.time })] }) }, item.id)))) })] })) : null] }));
}
