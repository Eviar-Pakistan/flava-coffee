import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NotificationButton } from '../NotificationButton';
export function MobileHeader({ title, subtitle, showBack, right, }) {
    const navigate = useNavigate();
    return (_jsx("header", { className: "sticky top-0 z-20 border-b border-border bg-white/95 px-4 pb-3 pt-3 backdrop-blur", children: _jsxs("div", { className: "flex items-center justify-between gap-3", children: [_jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [showBack ? (_jsx("button", { type: "button", onClick: () => navigate(-1), className: "rounded-full p-1.5 text-ink active:bg-surface", "aria-label": "Go back", children: _jsx(ArrowLeft, { className: "h-5 w-5" }) })) : null, _jsxs("div", { className: "min-w-0", children: [_jsx("h1", { className: "truncate text-[15px] font-bold text-ink", children: title }), subtitle ? (_jsx("p", { className: "truncate text-[11px] text-muted", children: subtitle })) : null] })] }), _jsxs("div", { className: "flex items-center gap-2", children: [right, _jsx(NotificationButton, {}), _jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700", children: "NM" })] })] }) }));
}
