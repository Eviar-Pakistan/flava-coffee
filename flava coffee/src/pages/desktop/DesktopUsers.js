import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus, UserRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Field, Modal, fieldClass } from '../../components/Modal';
import { RowMenu } from '../../components/RowMenu';
import { StatusBadge } from '../../components/desktop/StatusBadge';
import { DataTable, PageHeader, Panel, PrimaryButton, SearchInput, SelectField, StatCard, Tabs, } from '../../components/desktop/ui';
import { useOps } from '../../store/OpsProvider';
const tabs = ['Users', 'Teams', 'Roles'];
const teams = [
    { name: 'Leadership', members: 1, focus: 'National oversight' },
    { name: 'Sales', members: 2, focus: 'City accounts & orders' },
    { name: 'Operations', members: 2, focus: 'Warehouse & stock' },
    { name: 'Logistics', members: 1, focus: 'Dispatch & tracking' },
    { name: 'Finance', members: 1, focus: 'Invoices & credit' },
];
const roles = [
    { role: 'National Manager', access: 'Full system', seats: 1 },
    { role: 'City Manager', access: 'City sales + reports', seats: 3 },
    { role: 'Warehouse Manager', access: 'Inventory + transfers', seats: 4 },
    { role: 'Dispatch Coordinator', access: 'Shipments only', seats: 3 },
    { role: 'Finance Analyst', access: 'Billing + ledger', seats: 2 },
];
const roleOptions = [
    'National Manager',
    'City Manager',
    'Warehouse Manager',
    'Dispatch Coordinator',
    'Finance Analyst',
    'Sales Lead',
];
export function DesktopUsers() {
    const { data, inviteUser, updateUser, deleteUser } = useOps();
    const teamUsers = data.users;
    const [activeTab, setActiveTab] = useState('Users');
    const [team, setTeam] = useState('All Teams');
    const [query, setQuery] = useState('');
    const [creating, setCreating] = useState(false);
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState({
        name: '',
        email: '',
        role: 'Sales Lead',
        team: 'Sales',
        city: 'Karachi',
    });
    const filtered = useMemo(() => {
        return teamUsers.filter((u) => {
            const matchTeam = team === 'All Teams' || u.team === team;
            const q = query.toLowerCase();
            const matchQuery = !q ||
                u.name.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q) ||
                u.role.toLowerCase().includes(q);
            return matchTeam && matchQuery;
        });
    }, [teamUsers, team, query]);
    const teamCards = teams.map((item) => ({
        ...item,
        members: teamUsers.filter((user) => user.team === item.name).length,
    }));
    const roleRows = roles.map((item) => ({
        ...item,
        seats: teamUsers.filter((user) => user.role === item.role).length,
    }));
    const saveUser = () => {
        if (!draft.name.trim() || !draft.email.includes('@'))
            return;
        if (editing) {
            updateUser(editing.id, {
                name: draft.name.trim(),
                email: draft.email.trim(),
                role: draft.role,
                team: draft.team,
                city: draft.city,
            });
        }
        else {
            inviteUser(draft);
        }
        setCreating(false);
        setEditing(null);
    };
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Users & Teams", subtitle: "Roles, permissions, and regional team structure.", action: _jsxs(PrimaryButton, { onClick: () => {
                        setEditing(null);
                        setDraft({ name: '', email: '', role: 'Sales Lead', team: 'Sales', city: 'Karachi' });
                        setCreating(true);
                    }, children: [_jsx(Plus, { className: "h-4 w-4" }), "Create User"] }) }), _jsxs("div", { className: "mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4", children: [_jsx(StatCard, { label: "Team Members", value: String(teamUsers.length), hint: "across 5 teams" }), _jsx(StatCard, { label: "Active Now", value: String(teamUsers.filter((user) => user.status === 'Active').length), hint: "active accounts" }), _jsx(StatCard, { label: "Pending Invites", value: String(teamUsers.filter((user) => user.status === 'Invited').length), hint: "awaiting acceptance" }), _jsx(StatCard, { label: "Cities Covered", value: "3", hint: "KHI \u00B7 LHE \u00B7 ISB" })] }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: setActiveTab }) }), activeTab === 'Users' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-wrap items-end gap-3 border-b border-border px-4 py-4", children: [_jsx(SelectField, { label: "Team", value: team, onChange: setTeam, options: [
                                            'All Teams',
                                            'Leadership',
                                            'Sales',
                                            'Operations',
                                            'Logistics',
                                            'Finance',
                                        ] }), _jsxs("div", { className: "ml-auto w-full max-w-xs", children: [_jsx("p", { className: "mb-1 text-xs font-medium text-muted", children: "Search" }), _jsx(SearchInput, { placeholder: "Search name, email, or role...", value: query, onChange: setQuery })] })] }), _jsx(DataTable, { rows: filtered, rowKey: (row) => row.id, columns: [
                                    {
                                        key: 'user',
                                        header: 'User',
                                        render: (row) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700", children: _jsx(UserRound, { className: "h-4 w-4" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: row.name }), _jsx("p", { className: "text-xs text-muted", children: row.email })] })] })),
                                    },
                                    { key: 'role', header: 'Role', render: (row) => row.role },
                                    { key: 'team', header: 'Team', render: (row) => row.team },
                                    { key: 'city', header: 'City', render: (row) => row.city },
                                    {
                                        key: 'active',
                                        header: 'Last Active',
                                        render: (row) => (_jsx("span", { className: "text-muted", children: row.lastActive })),
                                    },
                                    {
                                        key: 'status',
                                        header: 'Status',
                                        render: (row) => _jsx(StatusBadge, { status: row.status }),
                                    },
                                    {
                                        key: 'actions',
                                        header: '',
                                        className: 'w-16',
                                        render: (row) => (_jsx(RowMenu, { onEdit: () => {
                                                setCreating(false);
                                                setEditing(row);
                                                setDraft({
                                                    name: row.name,
                                                    email: row.email,
                                                    role: row.role,
                                                    team: row.team,
                                                    city: row.city,
                                                });
                                            }, onDelete: () => {
                                                if (window.confirm(`Remove ${row.name}?`))
                                                    deleteUser(row.id);
                                            } })),
                                    },
                                ] })] })) : activeTab === 'Teams' ? (_jsx("div", { className: "grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3", children: teamCards.map((t) => (_jsxs("div", { className: "rounded-xl border border-border p-4", children: [_jsx("p", { className: "font-semibold", children: t.name }), _jsx("p", { className: "mt-1 text-xs text-muted", children: t.focus }), _jsxs("p", { className: "mt-3 text-sm font-medium text-brand-700", children: [t.members, " member", t.members === 1 ? '' : 's'] })] }, t.name))) })) : (_jsx(DataTable, { rows: roleRows, rowKey: (row) => row.role, columns: [
                            {
                                key: 'role',
                                header: 'Role',
                                render: (row) => _jsx("span", { className: "font-semibold", children: row.role }),
                            },
                            { key: 'access', header: 'Access', render: (row) => row.access },
                            { key: 'seats', header: 'Seats', render: (row) => row.seats },
                        ] }))] }), _jsxs(Modal, { open: creating || editing !== null, title: editing ? `Edit ${editing.name}` : 'Create user', onClose: () => {
                    setCreating(false);
                    setEditing(null);
                }, submitLabel: editing ? 'Save' : 'Create User', onSubmit: saveUser, children: [_jsx(Field, { label: "Name", children: _jsx("input", { className: fieldClass, value: draft.name, onChange: (event) => setDraft({ ...draft, name: event.target.value }) }) }), _jsx(Field, { label: "Email", children: _jsx("input", { className: fieldClass, type: "email", value: draft.email, onChange: (event) => setDraft({ ...draft, email: event.target.value }) }) }), _jsx(Field, { label: "Role", children: _jsx("select", { className: fieldClass, value: draft.role, onChange: (event) => setDraft({ ...draft, role: event.target.value }), children: roleOptions.map((item) => (_jsx("option", { children: item }, item))) }) }), _jsx(Field, { label: "Team", children: _jsx("select", { className: fieldClass, value: draft.team, onChange: (event) => setDraft({ ...draft, team: event.target.value }), children: teams.map((item) => (_jsx("option", { children: item.name }, item.name))) }) }), _jsx(Field, { label: "City", children: _jsx("select", { className: fieldClass, value: draft.city, onChange: (event) => setDraft({ ...draft, city: event.target.value }), children: ['Karachi', 'Lahore', 'Islamabad'].map((item) => (_jsx("option", { children: item }, item))) }) })] })] }));
}
