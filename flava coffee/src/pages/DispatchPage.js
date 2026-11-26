import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, Chip, StatusPill, statusTone, } from '../components/mobile/ui';
import { useOps } from '../store/OpsProvider';
const steps = ['Picked', 'Dispatched', 'In Transit', 'Delivered'];
const chips = ['All', 'Preparing', 'In Transit', 'Delivered'];
function ProgressTracker({ step }) {
    return (_jsxs("div", { className: "mt-3", children: [_jsxs("div", { className: "relative flex items-center justify-between px-1", children: [_jsx("div", { className: "absolute left-2 right-2 top-1/2 h-0.5 -translate-y-1/2 bg-border" }), _jsx("div", { className: "absolute left-2 top-1/2 h-0.5 -translate-y-1/2 bg-emerald-500 transition-all", style: { width: `calc(${(step / (steps.length - 1)) * 100}% - 0.25rem)` } }), steps.map((label, index) => {
                        const done = index <= step;
                        return (_jsx("div", { className: "relative z-10 flex flex-col items-center", children: _jsx("span", { className: `h-2.5 w-2.5 rounded-full ring-2 ring-white ${done ? 'bg-emerald-500' : 'bg-border'}` }) }, label));
                    })] }), _jsx("div", { className: "mt-2 flex justify-between", children: steps.map((label, index) => (_jsx("span", { className: `w-14 text-center text-[9px] font-medium ${index <= step ? 'text-emerald-700' : 'text-muted'}`, children: label }, label))) })] }));
}
export function DispatchPage() {
    const { data } = useOps();
    const dispatches = data.dispatches;
    const [chip, setChip] = useState('All');
    const filtered = useMemo(() => {
        return dispatches.filter((d) => chip === 'All' || d.status === chip);
    }, [dispatches, chip]);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Dispatch & Tracking", subtitle: "Shipment visibility" }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1", children: chips.map((c) => (_jsx(Chip, { label: c, active: chip === c, onClick: () => setChip(c) }, c))) }), _jsx("div", { className: "space-y-2.5", children: filtered.map((item) => (_jsxs(Card, { className: "p-3.5", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold", children: item.id }), _jsxs("p", { className: "mt-0.5 text-xs text-muted", children: [item.customer, " \u00B7 ", item.city] }), _jsx("p", { className: "mt-0.5 text-[11px] text-muted", children: item.orderId })] }), _jsx(StatusPill, { label: item.status, tone: statusTone(item.status) })] }), _jsx(ProgressTracker, { step: item.step })] }, item.id))) })] })] }));
}
