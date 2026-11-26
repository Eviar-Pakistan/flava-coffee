import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
export const fieldClass = 'w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100';
export function Field({ label, children, }) {
    return (_jsxs("label", { className: "block text-xs font-medium text-muted", children: [label, _jsx("div", { className: "mt-1.5", children: children })] }));
}
export function Modal({ open, title, onClose, children, onSubmit, submitLabel, }) {
    useEffect(() => {
        if (!open)
            return;
        const onKey = (event) => {
            if (event.key === 'Escape')
                onClose();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open, onClose]);
    if (!open)
        return null;
    return (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4", onClick: onClose, children: _jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": title, className: "max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl", onClick: (event) => event.stopPropagation(), children: [_jsxs("div", { className: "flex items-center justify-between gap-3", children: [_jsx("h2", { className: "text-lg font-semibold text-ink", children: title }), _jsx("button", { type: "button", onClick: onClose, className: "rounded-md px-2 py-1 text-sm text-muted hover:bg-surface", "aria-label": "Close", children: "Close" })] }), _jsx("div", { className: "mt-4 space-y-3", children: children }), _jsxs("div", { className: "mt-5 flex justify-end gap-2", children: [_jsx("button", { type: "button", onClick: onClose, className: "rounded-lg border border-border px-4 py-2 text-sm font-semibold text-ink hover:bg-surface", children: "Cancel" }), _jsx("button", { type: "button", onClick: onSubmit, className: "rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700", children: submitLabel })] })] }) }));
}
