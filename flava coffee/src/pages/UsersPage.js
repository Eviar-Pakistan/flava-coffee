import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { MobileHeader } from '../components/mobile/MobileHeader';
import { Card, Chip, SearchBar, StatusPill, statusTone, } from '../components/mobile/ui';
import { useOps } from '../store/OpsProvider';
export function UsersPage() {
    const { data } = useOps();
    const teamUsers = data.users;
    const [team, setTeam] = useState('All');
    const [query, setQuery] = useState('');
    const filtered = useMemo(() => {
        return teamUsers.filter((u) => {
            const matchTeam = team === 'All' || u.team === team;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                u.name.toLowerCase().includes(q) ||
                u.role.toLowerCase().includes(q);
            return matchTeam && matchQuery;
        });
    }, [teamUsers, team, query]);
    return (_jsxs("div", { className: "safe-bottom", children: [_jsx(MobileHeader, { title: "Users & Teams", subtitle: "People across cities", showBack: true }), _jsxs("div", { className: "space-y-3 px-4 py-4", children: [_jsx(SearchBar, { value: query, onChange: setQuery, placeholder: "Search people..." }), _jsx("div", { className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1", children: ['All', 'Sales', 'Operations', 'Logistics', 'Finance', 'Leadership'].map((c) => (_jsx(Chip, { label: c, active: team === c, onClick: () => setTeam(c) }, c))) }), _jsx("div", { className: "space-y-2.5", children: filtered.map((u) => (_jsxs(Card, { className: "flex items-center gap-3 p-3.5", children: [_jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700", children: u.name
                                        .split(' ')
                                        .map((n) => n[0])
                                        .slice(0, 2)
                                        .join('') }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("p", { className: "truncate text-sm font-bold", children: u.name }), _jsx(StatusPill, { label: u.status, tone: statusTone(u.status) })] }), _jsxs("p", { className: "mt-0.5 text-[11px] text-muted", children: [u.role, " \u00B7 ", u.city] })] })] }, u.id))) })] })] }));
}
