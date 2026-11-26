import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { MoreHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
export function RowMenu({ onEdit, onDelete, }) {
    const [open, setOpen] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const buttonRef = useRef(null);
    const menuRef = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const onDoc = (event) => {
            const target = event.target;
            if (buttonRef.current?.contains(target) || menuRef.current?.contains(target))
                return;
            setOpen(false);
        };
        const onKey = (event) => {
            if (event.key === 'Escape')
                setOpen(false);
        };
        document.addEventListener('mousedown', onDoc);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDoc);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);
    return (_jsxs(_Fragment, { children: [_jsx("button", { ref: buttonRef, type: "button", className: "rounded-md p-1.5 text-muted hover:bg-surface hover:text-ink", "aria-label": "Row actions", "aria-expanded": open, onClick: () => {
                    const rect = buttonRef.current?.getBoundingClientRect();
                    if (rect)
                        setCoords({ top: rect.bottom + 4, left: Math.max(8, rect.right - 144) });
                    setOpen((value) => !value);
                }, children: _jsx(MoreHorizontal, { className: "h-4 w-4" }) }), open ? (_jsxs("div", { ref: menuRef, className: "fixed z-40 w-36 overflow-hidden rounded-lg border border-border bg-white py-1 text-sm shadow-lg", style: { top: coords.top, left: coords.left }, children: [_jsx("button", { type: "button", className: "block w-full px-3 py-2 text-left hover:bg-surface", onClick: () => {
                            setOpen(false);
                            onEdit();
                        }, children: "Edit" }), _jsx("button", { type: "button", className: "block w-full px-3 py-2 text-left text-rose-600 hover:bg-rose-50", onClick: () => {
                            setOpen(false);
                            onDelete();
                        }, children: "Delete" })] })) : null] }));
}
